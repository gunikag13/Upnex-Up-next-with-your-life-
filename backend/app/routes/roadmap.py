from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, selectinload

from app import models, schemas
from app.db import get_db
from app.routes.profile import get_current_user
from app.services.openai_service import openai_service

router = APIRouter(prefix="/roadmap", tags=["roadmap"])


@router.post("/generate", response_model=schemas.RoadmapRead)
def generate_roadmap(payload: schemas.RoadmapCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    roadmap = models.Roadmap(user_id=current_user.id, career_name=payload.career_name, summary=payload.summary)
    db.add(roadmap)
    db.flush()

    for step in payload.steps:
        db.add(models.RoadmapStep(roadmap_id=roadmap.id, **step.model_dump()))

    db.commit()
    roadmap = db.query(models.Roadmap).options(selectinload(models.Roadmap.steps)).filter(models.Roadmap.id == roadmap.id).first()
    return roadmap


@router.post("/generate-from-career", response_model=schemas.RoadmapRead)
def generate_roadmap_from_career(
    payload: schemas.RoadmapGenerateRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    profile = db.query(models.StudentProfile).filter(models.StudentProfile.user_id == current_user.id).first()
    if not profile:
        raise HTTPException(status_code=400, detail="Complete onboarding first")

    generated = openai_service.generate_roadmap(
        {
            "career_name": payload.career_name,
            "full_name": profile.full_name,
            "education_level": profile.education_level,
            "field_of_study": profile.field_of_study,
            "interests": profile.interests,
            "strengths": profile.strengths,
            "current_skills": profile.current_skills,
            "biggest_challenge": profile.biggest_challenge,
            "goal": profile.goal,
            "work_style": profile.work_style,
            "weekly_time": profile.weekly_time,
        }
    )

    roadmap = models.Roadmap(user_id=current_user.id, career_name=generated["career_name"], summary=generated["summary"])
    db.add(roadmap)
    db.flush()

    for index, step in enumerate(generated["steps"], start=1):
        db.add(
            models.RoadmapStep(
                roadmap_id=roadmap.id,
                step_order=step.get("step_order", index),
                title=step["title"],
                description=step["description"],
                duration=step["duration"],
                status=step.get("status", "not_started"),
            )
        )

    db.commit()
    roadmap = db.query(models.Roadmap).options(selectinload(models.Roadmap.steps)).filter(models.Roadmap.id == roadmap.id).first()
    return roadmap


@router.get("/me", response_model=schemas.RoadmapRead)
def get_latest_roadmap(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    roadmap = (
        db.query(models.Roadmap)
        .options(selectinload(models.Roadmap.steps))
        .filter(models.Roadmap.user_id == current_user.id)
        .order_by(models.Roadmap.created_at.desc())
        .first()
    )
    if not roadmap:
        raise HTTPException(status_code=404, detail="Roadmap not found")
    return roadmap

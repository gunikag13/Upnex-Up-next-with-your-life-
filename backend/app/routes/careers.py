from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.db import get_db
from app.routes.profile import get_current_user
from app.services.openai_service import openai_service

router = APIRouter(prefix="/career", tags=["career"])


@router.post("/recommend", response_model=schemas.CareerRecommendationResponse)
def recommend_careers(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    profile = db.query(models.StudentProfile).filter(models.StudentProfile.user_id == current_user.id).first()
    if not profile:
        raise HTTPException(status_code=400, detail="Complete onboarding first")

    recommendations = openai_service.recommend_careers(
        {
            "full_name": profile.full_name,
            "age_range": profile.age_range,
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
    return schemas.CareerRecommendationResponse(recommendations=recommendations)


@router.post("/select", response_model=schemas.CareerSelectionRead)
def select_career(payload: schemas.CareerSelectionCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    selection = db.query(models.CareerSelection).filter(models.CareerSelection.user_id == current_user.id).first()
    if selection:
        selection.selected_career = payload.selected_career
        selection.reason = payload.reason
    else:
        selection = models.CareerSelection(user_id=current_user.id, **payload.model_dump())
        db.add(selection)

    db.commit()
    db.refresh(selection)
    return selection

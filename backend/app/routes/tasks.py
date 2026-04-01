from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.db import get_db
from app.routes.profile import get_current_user
from app.services.openai_service import openai_service

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.post("/generate", response_model=list[schemas.TaskRead])
def create_tasks(payload: list[schemas.TaskCreate], db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    created = []
    for task in payload:
        task_model = models.Task(user_id=current_user.id, **task.model_dump())
        db.add(task_model)
        created.append(task_model)
    db.commit()
    for task in created:
        db.refresh(task)
    return created


@router.post("/generate-from-roadmap", response_model=list[schemas.TaskRead])
def create_tasks_from_roadmap(
    payload: schemas.TaskGenerateRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    db.query(models.Task).filter(models.Task.user_id == current_user.id).delete()

    roadmap_query = db.query(models.Roadmap).filter(models.Roadmap.user_id == current_user.id)
    if payload.roadmap_id is not None:
        roadmap_query = roadmap_query.filter(models.Roadmap.id == payload.roadmap_id)

    roadmap = roadmap_query.order_by(models.Roadmap.created_at.desc()).first()
    if not roadmap:
        raise HTTPException(status_code=404, detail="Roadmap not found")

    steps = (
        db.query(models.RoadmapStep)
        .filter(models.RoadmapStep.roadmap_id == roadmap.id)
        .order_by(models.RoadmapStep.step_order.asc())
        .all()
    )
    if not steps:
        raise HTTPException(status_code=400, detail="Roadmap has no steps")

    generated_tasks = openai_service.generate_tasks(
        {
            "career_name": roadmap.career_name,
            "roadmap_summary": roadmap.summary,
            "steps": [
                {
                    "id": step.id,
                    "title": step.title,
                    "description": step.description,
                    "duration": step.duration,
                    "status": step.status,
                }
                for step in steps
            ],
        }
    )

    created = []
    for task in generated_tasks:
        task_model = models.Task(
            user_id=current_user.id,
            roadmap_step_id=task.get("roadmap_step_id"),
            title=task["title"],
            note=task.get("note", ""),
            bucket=task.get("bucket", "Today"),
            status=task.get("status", "pending"),
        )
        db.add(task_model)
        created.append(task_model)

    db.commit()
    for task in created:
        db.refresh(task)
    return created


@router.get("/me", response_model=list[schemas.TaskRead])
def get_tasks(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.Task).filter(models.Task.user_id == current_user.id).all()


@router.patch("/{task_id}", response_model=schemas.TaskRead)
def update_task(task_id: int, payload: schemas.TaskUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    task = db.query(models.Task).filter(models.Task.id == task_id, models.Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    task.status = payload.status
    db.commit()
    db.refresh(task)
    return task

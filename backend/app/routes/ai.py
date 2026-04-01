from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import models, schemas
from app.db import get_db
from app.routes.profile import get_current_user
from app.services.openai_service import openai_service

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/teacher", response_model=schemas.TeacherAnswer)
def ask_teacher(payload: schemas.TeacherQuestion, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    profile = db.query(models.StudentProfile).filter(models.StudentProfile.user_id == current_user.id).first()
    selected = db.query(models.CareerSelection).filter(models.CareerSelection.user_id == current_user.id).first()

    db.add(models.AIChatMessage(user_id=current_user.id, role="user", message=payload.question))
    answer = openai_service.answer_teacher_question(
        {
            "question": payload.question,
            "goal": profile.goal if profile else "",
            "current_skills": profile.current_skills if profile else "",
            "selected_career": selected.selected_career if selected else "",
        }
    )
    db.add(models.AIChatMessage(user_id=current_user.id, role="assistant", message=answer))
    db.commit()
    return schemas.TeacherAnswer(answer=answer)

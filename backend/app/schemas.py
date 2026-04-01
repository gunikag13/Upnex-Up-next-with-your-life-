from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserRead(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class StudentProfileCreate(BaseModel):
    full_name: str
    age_range: str
    education_level: str
    field_of_study: str
    interests: str
    strengths: str
    current_skills: str
    biggest_challenge: str
    goal: str
    work_style: str
    weekly_time: str


class StudentProfileRead(StudentProfileCreate):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)


class CareerRecommendationItem(BaseModel):
    title: str
    match_reason: str
    skills_needed: list[str]
    starter_projects: list[str] = []


class CareerRecommendationResponse(BaseModel):
    recommendations: list[CareerRecommendationItem]


class CareerSelectionCreate(BaseModel):
    selected_career: str
    reason: str


class CareerSelectionRead(CareerSelectionCreate):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)


class RoadmapStepCreate(BaseModel):
    step_order: int
    title: str
    description: str
    duration: str
    status: str = "not_started"


class RoadmapStepRead(RoadmapStepCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)


class RoadmapCreate(BaseModel):
    career_name: str
    summary: str
    steps: list[RoadmapStepCreate]


class RoadmapGenerateRequest(BaseModel):
    career_name: str


class RoadmapRead(BaseModel):
    id: int
    user_id: int
    career_name: str
    summary: str
    steps: list[RoadmapStepRead]

    model_config = ConfigDict(from_attributes=True)


class TaskCreate(BaseModel):
    title: str
    note: str = ""
    bucket: str = "Today"
    roadmap_step_id: int | None = None


class TaskGenerateRequest(BaseModel):
    roadmap_id: int | None = None


class TaskUpdate(BaseModel):
    status: Literal["pending", "done", "in_progress"]


class TaskRead(BaseModel):
    id: int
    title: str
    note: str
    bucket: str
    status: str
    roadmap_step_id: int | None

    model_config = ConfigDict(from_attributes=True)


class TeacherQuestion(BaseModel):
    question: str


class TeacherAnswer(BaseModel):
    answer: str


class MessageRead(BaseModel):
    id: int
    role: str
    message: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.db import Base, engine
from app.routes import ai, auth, careers, profile, roadmap, tasks

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name, debug=settings.debug)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(careers.router)
app.include_router(roadmap.router)
app.include_router(tasks.router)
app.include_router(ai.router)


@app.get("/")
def healthcheck():
    return {"status": "ok", "app": settings.app_name}

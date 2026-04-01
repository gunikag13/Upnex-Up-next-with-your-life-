from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.config import settings


database_url = settings.database_url
connect_args = {"check_same_thread": False} if database_url.startswith("sqlite") else {}

try:
    engine = create_engine(database_url, connect_args=connect_args)
except ModuleNotFoundError:
    fallback_url = "sqlite:///./upnex.db"
    engine = create_engine(fallback_url, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

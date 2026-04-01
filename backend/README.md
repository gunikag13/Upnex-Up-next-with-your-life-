# Upnex Backend

This is the FastAPI backend for Upnex.

## Responsibilities

- register and login users
- store student onboarding answers
- recommend careers from student profile data
- save chosen career path
- generate a roadmap for the selected path
- generate tasks from the roadmap
- answer student questions through the AI teacher endpoint

## Backend Structure

```text
backend/
|-- requirements.txt
|-- .env.example
|-- README.md
`-- app/
    |-- main.py
    |-- config.py
    |-- db.py
    |-- auth.py
    |-- models.py
    |-- schemas.py
    |-- routes/
    |   |-- auth.py
    |   |-- profile.py
    |   |-- careers.py
    |   |-- roadmap.py
    |   |-- tasks.py
    |   `-- ai.py
    `-- services/
        `-- openai_service.py
```

## Routes

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `POST /profile/onboarding`
- `GET /profile/me`
- `POST /career/recommend`
- `POST /career/select`
- `POST /roadmap/generate`
- `POST /roadmap/generate-from-career`
- `GET /roadmap/me`
- `POST /tasks/generate`
- `POST /tasks/generate-from-roadmap`
- `GET /tasks/me`
- `PATCH /tasks/{task_id}`
- `POST /ai/teacher`

## Student Onboarding Fields

- `full_name`
- `age_range`
- `education_level`
- `field_of_study`
- `interests`
- `strengths`
- `current_skills`
- `biggest_challenge`
- `goal`
- `work_style`
- `weekly_time`

## Database

Recommended production database:

- `PostgreSQL`

Quickest local database:

- `SQLite`

Also supported:

- `MySQL`

## Example Environment

```env
APP_NAME=Upnex API
DEBUG=true
DATABASE_URL=sqlite:///./upnex.db
JWT_SECRET=change-me-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

## Run

```bash
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

## API Docs

```text
http://127.0.0.1:8000/docs
```

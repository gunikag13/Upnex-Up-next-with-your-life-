# Upnex

Upnex is an AI-powered career guidance web application for students. It helps a student create an account, answer onboarding questions, get career suggestions, choose a path, generate a roadmap, manage tasks, and ask an AI teacher for help.

## What This Project Includes

- frontend website built with `HTML`, `CSS`, and `JavaScript`
- backend API built with `FastAPI`
- authentication and onboarding flow
- career recommendation flow
- roadmap and task generation flow
- resume support section
- AI teacher endpoint support

## Project Structure

```text
upnex/
|-- index.html
|-- styles.css
|-- app.js
|-- README.md
|-- .gitignore
|-- Upnex.pdf
|-- aboutU.pdf
|-- aboutu_page.png
`-- backend/
    |-- README.md
    |-- requirements.txt
    |-- .env.example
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

## Main User Flow

1. User signs up or signs in.
2. User fills the onboarding questionnaire.
3. Backend stores the student profile.
4. Backend suggests career options based on the submitted answers.
5. User chooses a suitable career path.
6. Backend generates a roadmap for that selected path.
7. Backend generates tasks from the roadmap.
8. User can continue with roadmap, tasks, resume support, and AI teacher.

## Frontend

Frontend files:

- [index.html](/c:/upnex/index.html)
- [styles.css](/c:/upnex/styles.css)
- [app.js](/c:/upnex/app.js)

What the frontend handles:

- navigation and page views
- authentication UI
- onboarding questionnaire UI
- recommendations UI
- roadmap and task UI
- AI teacher UI
- resume lab UI

## Backend

Backend files live inside [backend](/c:/upnex/backend).

What the backend handles:

- user registration and login
- JWT token handling
- onboarding/profile save and fetch
- career recommendations
- roadmap generation
- task generation and status updates
- AI teacher responses

See [backend/README.md](/c:/upnex/backend/README.md) for backend details.

## How To Run

### Frontend

Open [index.html](/c:/upnex/index.html) with Live Server or another local static server.

### Backend

From [backend](/c:/upnex/backend):

```bash
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Swagger docs:

```text
http://127.0.0.1:8000/docs
```

## Environment

Use `.env.example` as reference. Do not commit real secrets.

For quick local running:

```env
DATABASE_URL=sqlite:///./upnex.db
JWT_SECRET=change-me-in-production
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

## Submission Notes

- `.env`, local database files, caches, and editor files are ignored by Git
- the repository contains the application code and intended project assets
- if no real AI API key is added, backend fallbacks keep the app usable for demo purposes

import json

from openai import OpenAI

from app.config import settings


class OpenAIService:
    def __init__(self) -> None:
        self.enabled = bool(settings.openai_api_key)
        self.client = OpenAI(api_key=settings.openai_api_key) if self.enabled else None

    @staticmethod
    def _fallback_recommendations() -> list[dict]:
        return [
            {
                "title": "Frontend Developer",
                "match_reason": "Strong fit for students who like visual work, interfaces, and practical projects.",
                "skills_needed": ["HTML", "CSS", "JavaScript", "React"],
                "starter_projects": ["Personal portfolio", "Landing page clone"],
            },
            {
                "title": "UI/UX Designer",
                "match_reason": "Good fit for students who enjoy layout, clarity, and design thinking.",
                "skills_needed": ["Figma", "Wireframing", "User research"],
                "starter_projects": ["App redesign", "Design case study"],
            },
            {
                "title": "Product Analyst",
                "match_reason": "Useful path for students who like structured thinking and problem solving.",
                "skills_needed": ["Excel", "SQL", "Communication"],
                "starter_projects": ["Dashboard analysis", "User metrics report"],
            },
        ]

    @staticmethod
    def _fallback_roadmap(career_name: str) -> dict:
        return {
            "career_name": career_name,
            "summary": f"A beginner-friendly plan for becoming a {career_name} through focused practice, projects, and consistent weekly execution.",
            "steps": [
                {
                    "step_order": 1,
                    "title": "Build the basics",
                    "description": "Learn the core foundations needed to understand the field and start small practical work.",
                    "duration": "2 weeks",
                    "status": "not_started",
                },
                {
                    "step_order": 2,
                    "title": "Practice through mini projects",
                    "description": "Turn concepts into visible proof by completing small, targeted projects.",
                    "duration": "3 weeks",
                    "status": "not_started",
                },
                {
                    "step_order": 3,
                    "title": "Create one strong portfolio project",
                    "description": "Build one project that clearly shows skill, decision making, and consistency.",
                    "duration": "4 weeks",
                    "status": "not_started",
                },
                {
                    "step_order": 4,
                    "title": "Prepare for internships",
                    "description": "Refine resume, polish GitHub or portfolio, and begin targeted applications.",
                    "duration": "2 weeks",
                    "status": "not_started",
                },
            ],
        }

    @staticmethod
    def _fallback_tasks(steps: list[dict]) -> list[dict]:
        generated = []
        for index, step in enumerate(steps[:4]):
            generated.append(
                {
                    "roadmap_step_id": step["id"],
                    "title": f"Complete work for {step['title']}",
                    "note": step["description"],
                    "bucket": "Today" if index == 0 else "This Week",
                    "status": "pending",
                }
            )
        return generated

    def recommend_careers(self, profile: dict) -> list[dict]:
        if not self.enabled:
            return self._fallback_recommendations()

        prompt = f"""
        You are helping a student choose a career path.
        Profile: {json.dumps(profile)}
        Return strict JSON with key recommendations.
        Each item must contain title, match_reason, skills_needed, and starter_projects.
        """
        try:
            response = self.client.responses.create(model=settings.openai_model, input=prompt)
            data = json.loads(response.output_text)
            return data["recommendations"]
        except Exception:
            return self._fallback_recommendations()

    def answer_teacher_question(self, context: dict) -> str:
        if not self.enabled:
            return "Break the problem into one small question. Learn the next concept, finish one task, then ask the next question."

        prompt = f"""
        You are an AI teacher for Upnex. Answer simply, clearly, and practically.
        Context: {json.dumps(context)}
        """
        response = self.client.responses.create(model=settings.openai_model, input=prompt)
        return response.output_text

    def generate_roadmap(self, context: dict) -> dict:
        if not self.enabled:
            return self._fallback_roadmap(context["career_name"])

        prompt = f"""
        You are generating a career roadmap for a student.
        Context: {json.dumps(context)}
        Return strict JSON with keys career_name, summary, and steps.
        Each item in steps must contain step_order, title, description, duration, and status.
        """
        try:
            response = self.client.responses.create(model=settings.openai_model, input=prompt)
            return json.loads(response.output_text)
        except Exception:
            return self._fallback_roadmap(context["career_name"])

    def generate_tasks(self, context: dict) -> list[dict]:
        if not self.enabled:
            return self._fallback_tasks(context.get("steps", []))

        prompt = f"""
        You are generating actionable student tasks from a roadmap.
        Context: {json.dumps(context)}
        Return strict JSON with a top-level key tasks.
        Each task must contain roadmap_step_id, title, note, bucket, and status.
        """
        try:
            response = self.client.responses.create(model=settings.openai_model, input=prompt)
            data = json.loads(response.output_text)
            return data["tasks"]
        except Exception:
            return self._fallback_tasks(context.get("steps", []))


openai_service = OpenAIService()

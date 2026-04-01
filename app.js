const API_BASE = "http://127.0.0.1:8000";
const AUTH_TOKEN_KEY = "upnex_auth_token";

const appState = {
  route: "landing",
  selectedCareerId: "frontend",
  authMode: "signin",
  authMethod: "",
  authToken: localStorage.getItem(AUTH_TOKEN_KEY) || "",
  currentUser: null,
  careerRecommendations: null,
  roadmapData: null,
  taskBuckets: null,
  onboarding: {
    name: "Student Name",
    ageRange: "18-20",
    education: "2nd year college",
    fieldOfStudy: "Your field of study",
    interests: "Your interests",
    strengths: "Your strengths",
    skills: "Your current skills",
    challenge: "Your biggest current challenge",
    goal: "Your main goal",
    workStyle: "Creative and visual",
    time: "10 hrs/week"
  },
  teacherMessages: [
    {
      role: "ai",
      text: "Hi. I am the AI Teacher mock for Upnex. Ask beginner questions and I will answer simply."
    }
  ]
};

const content = {
  features: [
    {
      title: "Discover",
      copy: "Find suitable careers based on interests, current skills, and long-term goals."
    },
    {
      title: "Plan",
      copy: "Generate a structured roadmap so the user can see the path instead of guessing."
    },
    {
      title: "Execute",
      copy: "Convert the roadmap into daily and weekly tasks that feel manageable."
    },
    {
      title: "Learn",
      copy: "Use an AI teacher for ELI5 explanations and continuous support."
    }
  ],
  studentFlow: [
    {
      step: "1. Register",
      copy: "Student creates account and basic profile."
    },
    {
      step: "2. Self-check",
      copy: "Student enters interests, skills, goals, and available time."
    },
    {
      step: "3. Career match",
      copy: "Upnex suggests careers that fit the student instead of trend-chasing."
    },
    {
      step: "4. Roadmap",
      copy: "System creates a phase-wise learning path."
    },
    {
      step: "5. Daily action",
      copy: "Roadmap is broken into tasks the student can actually finish."
    },
    {
      step: "6. AI support",
      copy: "Student asks questions, gets ELI5 help, and keeps moving."
    }
  ],
  careers: [
    {
      id: "frontend",
      title: "Frontend Developer",
      match: "Strong fit for someone who likes design, user experience, and building visible results.",
      why: "Combines creativity with practical coding. Good for internship portfolios because projects are easy to show.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Git", "UI thinking"],
      phase: "Phase 2: JavaScript Basics",
      summary: "A visual, product-facing path for someone who likes design, interfaces, and building useful experiences."
    },
    {
      id: "uiux",
      title: "UI/UX Designer",
      match: "Good fit for someone who enjoys layouts, visual thinking, and simplifying experiences for users.",
      why: "Design-heavy path with strong portfolio focus and lower code dependency at the start.",
      skills: ["Figma", "User research", "Wireframing", "Visual systems", "Prototyping"],
      phase: "Phase 1: Design Foundations",
      summary: "A user-centered path focused on designing clear, useful digital experiences."
    },
    {
      id: "product",
      title: "Product Analyst",
      match: "Good fit for someone who likes understanding users, patterns, and making decisions from data.",
      why: "Blends communication, business thinking, and analytics into a career path with broad growth options.",
      skills: ["Excel", "SQL", "Problem solving", "Communication", "Metrics thinking"],
      phase: "Phase 1: Analytical Basics",
      summary: "A problem-solving path that connects users, data, and product decisions."
    }
  ],
  roadmap: [
    {
      title: "Phase 1: Web Basics",
      duration: "2 weeks",
      status: "done",
      description: "Understand how websites are structured and styled with HTML and CSS.",
      bullets: ["Build a profile card", "Clone a landing page section", "Learn semantic tags"]
    },
    {
      title: "Phase 2: JavaScript Basics",
      duration: "3 weeks",
      status: "in progress",
      description: "Learn programming basics and connect JavaScript to real page behavior.",
      bullets: ["Variables and functions", "DOM events", "Mini calculator and to-do app"]
    },
    {
      title: "Phase 3: React Foundations",
      duration: "3 weeks",
      status: "up next",
      description: "Move from plain pages to reusable components and state-based UI.",
      bullets: ["Props and components", "State and events", "Simple dashboard build"]
    },
    {
      title: "Phase 4: Portfolio Projects",
      duration: "4 weeks",
      status: "up next",
      description: "Build projects that prove skills, not just theory.",
      bullets: ["Career dashboard", "Landing page", "Task tracker"]
    },
    {
      title: "Phase 5: Resume and Applications",
      duration: "2 weeks",
      status: "up next",
      description: "Convert work into resume bullets, GitHub proof, and internship applications.",
      bullets: ["Write resume bullets", "Polish GitHub", "Apply to internships"]
    }
  ],
  tasks: {
    Today: [
      {
        title: "Watch one 20-minute JavaScript basics video",
        note: "Focus on variables and functions."
      },
      {
        title: "Build a button click counter",
        note: "Use HTML, CSS, and JavaScript together."
      },
      {
        title: "Ask AI to explain DOM in simple words",
        note: "Turn confusion into plain language."
      }
    ],
    "This Week": [
      {
        title: "Complete a mini to-do app",
        note: "It should add and delete tasks."
      },
      {
        title: "Push one project to GitHub",
        note: "Make your work visible."
      }
    ],
    Later: [
      {
        title: "Start React basics",
        note: "After JavaScript feels less scary."
      },
      {
        title: "Draft internship resume",
        note: "Use projects and skills, not generic filler."
      }
    ]
  },
  mentors: [
    {
      name: "Aarav Menon",
      role: "Frontend Engineer",
      note: "Helps with beginner projects, portfolios, and interview prep."
    },
    {
      name: "Riya Sethi",
      role: "UI/UX Designer",
      note: "Gives feedback on visual design, case studies, and portfolio quality."
    },
    {
      name: "Kabir Jain",
      role: "Product Analyst",
      note: "Supports students moving toward analytics and product thinking."
    }
  ],
  aboutSections: [
    "Problem statement: why students feel lost choosing careers.",
    "Solution summary: how Upnex moves from confusion to guided execution.",
    "Feature overview: discover, plan, execute, learn.",
    "Technology stack: React frontend, FastAPI backend, OpenRouter LLMs.",
    "Demo assets: PPT, walkthrough, GitHub repo, API docs.",
    "Future scope: mentors, jobs, resume builder, portfolio builder."
  ]
};

const pageTitles = {
  landing: "Up next in your life.",
  onboarding: "Sign in",
  recommendations: "Personalized career directions.",
  dashboard: "One place to see the whole journey.",
  roadmap: "Clear path. Small steps.",
  tasks: "Do next, not everything at once.",
  teacher: "Explain it simply.",
  resume: "Turn skills into proof.",
  mentors: "Get guidance from our experts",
  about: "About our Project"
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function setAuthToken(token) {
  appState.authToken = token;
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

function setNote(id, message, tone = "") {
  const element = document.getElementById(id);
  if (!element) {
    return;
  }
  element.textContent = message;
  element.classList.remove("success", "error");
  if (tone) {
    element.classList.add(tone);
  }
}

async function apiRequest(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (appState.authToken) {
    headers.Authorization = `Bearer ${appState.authToken}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let detail = "Something went wrong";
    try {
      const errorData = await response.json();
      detail = errorData.detail || detail;
    } catch {
      detail = response.statusText || detail;
    }
    throw new Error(detail);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function mapBackendRecommendations(recommendations) {
  return recommendations.map((item, index) => ({
    id: slugify(item.title || `career-${index + 1}`),
    title: item.title,
    match: item.match_reason,
    why: item.starter_projects?.length
      ? `Starter projects: ${item.starter_projects.join(", ")}.`
      : item.match_reason,
    skills: item.skills_needed || [],
    phase: "Phase 1: Foundations",
    summary: item.match_reason,
  }));
}

function mapProfileToBackend(payload) {
  return {
    full_name: payload.name,
    age_range: payload.ageRange,
    education_level: payload.education,
    field_of_study: payload.fieldOfStudy,
    interests: payload.interests,
    strengths: payload.strengths,
    current_skills: payload.skills,
    biggest_challenge: payload.challenge,
    goal: payload.goal,
    work_style: payload.workStyle,
    weekly_time: payload.time,
  };
}

function mapProfileFromBackend(profile) {
  return {
    name: profile.full_name,
    ageRange: profile.age_range,
    education: profile.education_level,
    fieldOfStudy: profile.field_of_study,
    interests: profile.interests,
    strengths: profile.strengths,
    skills: profile.current_skills,
    challenge: profile.biggest_challenge,
    goal: profile.goal,
    workStyle: profile.work_style,
    time: profile.weekly_time,
  };
}

function groupTasks(tasks) {
  const grouped = {
    Today: [],
    "This Week": [],
    Later: [],
  };

  tasks.forEach((task) => {
    const bucket = grouped[task.bucket] ? task.bucket : "Later";
    grouped[bucket].push(task);
  });

  return grouped;
}

function renderLandingFeatures() {
  const container = document.getElementById("landing-features");
  container.innerHTML = content.features.map((item) => `
    <article class="feature-card">
      <p class="eyebrow">Core feature</p>
      <h4>${item.title}</h4>
      <p>${item.copy}</p>
    </article>
  `).join("");
}

function renderStudentFlow() {
  const container = document.getElementById("student-flowchart");
  container.innerHTML = content.studentFlow.map((item) => `
    <article class="flow-node">
      <p class="eyebrow">Flow</p>
      <h4>${item.step}</h4>
      <p>${item.copy}</p>
    </article>
  `).join("");
}

function renderRecommendations() {
  const container = document.getElementById("recommendation-cards");
  const note = document.getElementById("match-note");
  const recommendations = appState.careerRecommendations || content.careers;
  note.textContent = `${appState.onboarding.name}'s interests, strengths, and goals suggest paths that balance creativity, structure, and employable skills.`;

  container.innerHTML = recommendations.map((career) => `
    <article class="career-card">
      <p class="eyebrow">Career match</p>
      <h4>${career.title}</h4>
      <p><strong>Fit:</strong> ${career.match}</p>
      <p>${career.why}</p>
      <ul class="tag-list">
        ${career.skills.map((skill) => `<li class="tag">${skill}</li>`).join("")}
      </ul>
      <button class="primary-button choose-career" data-career-id="${career.id}">Choose This Path</button>
    </article>
  `).join("");
}

function renderDashboard() {
  const selected = getSelectedCareer();
  const roadmapSteps = appState.roadmapData?.steps?.length ? appState.roadmapData.steps : content.roadmap;
  const activeStep = roadmapSteps.find((step) => step.status === "in_progress" || step.status === "not_started" || step.status === "up next") || roadmapSteps[0];
  const doneSteps = roadmapSteps.filter((step) => step.status === "done").length;
  const progress = roadmapSteps.length ? Math.round((doneSteps / roadmapSteps.length) * 100) : 0;
  const taskBuckets = appState.taskBuckets || content.tasks;
  const todayTasks = taskBuckets.Today || [];

  document.getElementById("selected-career-title").textContent = selected.title;
  document.getElementById("selected-career-summary").textContent = selected.summary;
  document.getElementById("current-phase-title").textContent = activeStep?.title || selected.phase;
  document.getElementById("current-phase-copy").textContent = activeStep?.description || selected.summary;
  document.getElementById("overall-progress-label").textContent = `${progress}%`;
  document.getElementById("overall-progress-bar").style.width = `${progress}%`;
  document.getElementById("today-task-count").textContent = `${todayTasks.length} tasks ready`;

  const preview = document.getElementById("dashboard-roadmap-preview");
  preview.innerHTML = roadmapSteps.slice(0, 3).map((item) => `
    <article class="list-item">
      <div class="meta-row">
        <span class="pill">${item.status}</span>
        <span class="pill">${item.duration}</span>
      </div>
      <h4>${item.title}</h4>
      <p>${item.description}</p>
    </article>
  `).join("");
}

function renderRoadmap() {
  const timeline = document.getElementById("roadmap-timeline");
  const roadmapSteps = appState.roadmapData?.steps?.length ? appState.roadmapData.steps : content.roadmap;
  timeline.innerHTML = roadmapSteps.map((item) => `
    <article class="timeline-item">
      <div class="meta-row">
        <span class="pill">${item.status}</span>
        <span class="pill">${item.duration}</span>
      </div>
      <h4>${item.title}</h4>
      <p>${item.description}</p>
      ${item.bullets?.length ? `
      <ul class="tag-list">
        ${item.bullets.map((bullet) => `<li class="tag">${bullet}</li>`).join("")}
      </ul>` : ""}
    </article>
  `).join("");
}

function renderTasks() {
  const container = document.getElementById("task-columns");
  const taskBuckets = appState.taskBuckets || content.tasks;
  container.innerHTML = Object.entries(taskBuckets).map(([bucket, tasks]) => `
    <section class="task-column">
      <p class="eyebrow">${bucket}</p>
      <h4>${bucket === "Today" ? "Immediate focus" : bucket}</h4>
      <div class="task-list">
        ${tasks.map((task, index) => `
          <article class="task-card">
            <div class="task-top">
              <input type="checkbox" data-task-id="${task.id || ""}" ${task.status === "done" || (!task.status && bucket !== "Later" && index === 0) ? "checked" : ""}>
              <div>
                <strong>${task.title}</strong>
                <p>${task.note}</p>
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function launchTaskConfetti(target) {
  const origin = target.getBoundingClientRect();
  const colors = ["#45d0ff", "#6f7cff", "#39f0b3", "#ffb347", "#ffffff"];
  const pieces = Array.from({ length: 18 }, (_, index) => {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${origin.left + origin.width / 2}px`;
    piece.style.top = `${origin.top + origin.height / 2}px`;
    piece.style.setProperty("--confetti-x", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--confetti-y", `${-80 - Math.random() * 120}px`);
    piece.style.setProperty("--confetti-rotate", `${Math.random() * 540 - 270}deg`);
    piece.style.setProperty("--confetti-delay", `${index * 12}ms`);
    piece.style.background = colors[index % colors.length];
    document.body.appendChild(piece);
    return piece;
  });

  window.setTimeout(() => {
    pieces.forEach((piece) => piece.remove());
  }, 1400);
}

function renderTeacher() {
  const chat = document.getElementById("chat-window");
  chat.innerHTML = appState.teacherMessages.map((message) => `
    <div class="message ${message.role}">${message.text}</div>
  `).join("");
  chat.scrollTop = chat.scrollHeight;
}

function renderResume() {
  const education = document.getElementById("resume-education");
  const skills = document.getElementById("resume-skills");
  const projects = document.getElementById("resume-projects");
  const selected = getSelectedCareer();
  const studentName = appState.onboarding.name || "Student";
  const educationLevel = appState.onboarding.education || "College student";
  const fieldOfStudy = appState.onboarding.fieldOfStudy || "General studies";

  document.getElementById("resume-name").textContent = studentName;
  document.getElementById("resume-summary").textContent = `Aspiring ${selected.title.toLowerCase()} building practical skills, shipping portfolio-ready work, and preparing for internship opportunities.`;

  education.innerHTML = [
    {
      title: educationLevel,
      note: `${fieldOfStudy} | Career focus: ${selected.title}`
    },
    {
      title: "Learning track",
      note: `${appState.onboarding.goal || "Building toward internship readiness"}`
    }
  ].map((item) => `
    <article class="list-item">
      <strong>${item.title}</strong>
      <p>${item.note}</p>
    </article>
  `).join("");

  skills.innerHTML = selected.skills.map((skill) => `<li class="tag">${skill}</li>`).join("");
  projects.innerHTML = [
    "Built a responsive landing page with strong visual hierarchy, structured sections, and mobile-friendly layout decisions.",
    "Developed a JavaScript task tracker featuring add, delete, and progress interactions to strengthen DOM and state fundamentals.",
    "Designed and implemented a career dashboard concept based on student workflow needs, roadmap visibility, and execution support."
  ].map((item) => `<article class="list-item"><p>${item}</p></article>`).join("");

  document.getElementById("recommendation-body").textContent = `${studentName} has shown strong initiative in building toward a ${selected.title.toLowerCase()} path. They have taken consistent steps to improve practical skills, complete hands-on projects, and turn learning into visible proof of effort. Their work reflects curiosity, follow-through, and a genuine willingness to grow through feedback and practice.`;
  document.getElementById("recommendation-close").textContent = "Sincerely, Career Mentor";
}

function renderMentors() {
  const container = document.getElementById("mentor-cards");
  container.innerHTML = content.mentors.map((mentor) => `
    <article class="mentor-card">
      <p class="eyebrow">Mentor preview</p>
      <h4>${mentor.name}</h4>
      <p><strong>${mentor.role}</strong></p>
      <p>${mentor.note}</p>
      <button class="secondary-button full">Request Guidance</button>
    </article>
  `).join("");
}

function renderAbout() {
  const container = document.getElementById("about-sections");
  if (!container) {
    return;
  }
  container.innerHTML = content.aboutSections.map((item) => `
    <article class="list-item">
      <p>${item}</p>
    </article>
  `).join("");
}

function renderAuthMode() {
  const signupNameField = document.getElementById("signup-name-field");
  const signupConfirmField = document.getElementById("signup-confirm-field");
  const authNote = document.getElementById("auth-note");
  const authSubmitButton = document.getElementById("auth-submit-button");
  const authNameInput = document.querySelector('input[name="authName"]');
  const confirmPasswordInput = document.querySelector('input[name="confirmPassword"]');

  document.querySelectorAll(".auth-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.authMode === appState.authMode);
  });

  const isSignup = appState.authMode === "signup";

  if (signupNameField) {
    signupNameField.hidden = !isSignup;
  }

  if (signupConfirmField) {
    signupConfirmField.hidden = !isSignup;
  }

  if (authNameInput) {
    authNameInput.required = isSignup;
  }

  if (confirmPasswordInput) {
    confirmPasswordInput.required = isSignup;
  }

  if (authSubmitButton) {
    authSubmitButton.textContent = isSignup ? "Create Account" : "Continue to Profile";
  }

  if (authNote) {
    authNote.textContent = isSignup
      ? "Create your account to continue to your profile."
      : "Sign in to continue to your profile.";
  }
}

function revealProfileForm(method = "email") {
  const profileShell = document.getElementById("profile-shell");
  const authNote = document.getElementById("auth-note");
  const nameInput = document.querySelector('#onboarding-form input[name="name"]');
  const authNameInput = document.querySelector('input[name="authName"]');

  appState.authMethod = method;

  if (profileShell) {
    profileShell.hidden = false;
  }

  if (method === "google") {
    if (authNote) {
      authNote.textContent = "Google sign-in will be connected soon. You can continue to your profile for now.";
    }
  }

  if (authNameInput && authNameInput.value.trim() && nameInput && !nameInput.value.trim()) {
    nameInput.value = authNameInput.value.trim();
  }
}

function hideProfileForm() {
  const profileShell = document.getElementById("profile-shell");
  if (profileShell) {
    profileShell.hidden = true;
  }
}

function setRoute(route) {
  appState.route = route;
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === `${route}-view`);
  });
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.route === route);
  });
  document.getElementById("page-title").textContent = pageTitles[route];
}

function getSelectedCareer() {
  const recommendations = appState.careerRecommendations || content.careers;
  return recommendations.find((career) => career.id === appState.selectedCareerId) || recommendations[0];
}

async function chooseCareer(id) {
  appState.selectedCareerId = id;
  const selected = getSelectedCareer();

  if (appState.authToken) {
    try {
      await apiRequest("/career/select", {
        method: "POST",
        body: JSON.stringify({
          selected_career: selected.title,
          reason: selected.match,
        }),
      });

      const roadmap = await apiRequest("/roadmap/generate-from-career", {
        method: "POST",
        body: JSON.stringify({
          career_name: selected.title,
        }),
      });
      appState.roadmapData = roadmap;

      const generatedTasks = await apiRequest("/tasks/generate-from-roadmap", {
        method: "POST",
        body: JSON.stringify({
          roadmap_id: roadmap.id,
        }),
      });
      appState.taskBuckets = groupTasks(generatedTasks);
    } catch (error) {
      console.error("Failed to generate backend career flow:", error);
    }
  }

  renderDashboard();
  renderRoadmap();
  renderTasks();
  renderResume();
  setRoute("roadmap");
}

function fillDemoAnswers() {
  const form = document.getElementById("onboarding-form");
  Object.entries(appState.onboarding).forEach(([key, value]) => {
    if (form.elements[key]) {
      form.elements[key].value = value;
    }
  });
}

async function restoreSession() {
  if (!appState.authToken) {
    return;
  }

  try {
    const currentUser = await apiRequest("/auth/me");
    appState.currentUser = currentUser;
    setNote("auth-note", `Signed in as ${currentUser.name}.`, "success");
    revealProfileForm("email");

    try {
      const profile = await apiRequest("/profile/me");
      appState.onboarding = mapProfileFromBackend(profile);
      fillDemoAnswers();
    } catch {}

    try {
      const roadmap = await apiRequest("/roadmap/me");
      appState.roadmapData = roadmap;
    } catch {}

    try {
      const tasks = await apiRequest("/tasks/me");
      appState.taskBuckets = groupTasks(tasks);
    } catch {}
  } catch (error) {
    console.error("Session restore failed:", error);
    setAuthToken("");
    appState.currentUser = null;
    hideProfileForm();
  }
}

function answerPrompt(question) {
  const lower = question.toLowerCase();

  if (lower.includes("javascript")) {
    return "JavaScript is the part of a website that makes things move and react. HTML is the skeleton, CSS is the clothes, JavaScript is the brain that says what happens when you click something.";
  }

  if (lower.includes("react")) {
    return "React is a way to build websites using small reusable pieces called components. Instead of making one giant page, you make little blocks and join them together.";
  }

  if (lower.includes("resume")) {
    return "A resume is a short proof sheet. It should show what you can do, what you built, and why someone should trust you with work.";
  }

  if (lower.includes("project")) {
    return "Start with a small project that looks real: a landing page, a to-do app, or a student dashboard. Employers trust visible work more than random course certificates.";
  }

  return "Break the scary thing into a tiny question. Upnex works best when the user asks one problem at a time: what to learn, what to build, or what to do next.";
}

function bindEvents() {
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.addEventListener("click", () => setRoute(button.dataset.route));
  });

  document.querySelectorAll("[data-route-target]").forEach((button) => {
    button.addEventListener("click", () => setRoute(button.dataset.routeTarget));
  });

  document.querySelectorAll(".auth-tab").forEach((button) => {
    button.addEventListener("click", () => {
      appState.authMode = button.dataset.authMode;
      renderAuthMode();
    });
  });

  document.getElementById("auth-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "").trim();
    const authName = String(formData.get("authName") || "").trim();
    const confirmPassword = String(formData.get("confirmPassword") || "").trim();

    try {
      setNote("auth-note", appState.authMode === "signup" ? "Creating account..." : "Signing in...");

      if (appState.authMode === "signup") {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match");
        }

        const registerData = await apiRequest("/auth/register", {
          method: "POST",
          body: JSON.stringify({
            name: authName,
            email,
            password,
          }),
        });
        setAuthToken(registerData.access_token);
      } else {
        const loginData = await apiRequest("/auth/login", {
          method: "POST",
          body: JSON.stringify({
            email,
            password,
          }),
        });
        setAuthToken(loginData.access_token);
      }

      const currentUser = await apiRequest("/auth/me");
      appState.currentUser = currentUser;
      setNote("auth-note", `Signed in as ${currentUser.name}. Continue to your profile.`, "success");
      revealProfileForm("email");
    } catch (error) {
      setNote("auth-note", error.message || "Unable to authenticate.", "error");
    }
  });

  document.getElementById("google-auth-button").addEventListener("click", () => {
    revealProfileForm("google");
  });

  document.getElementById("fill-demo").addEventListener("click", () => {
    revealProfileForm(appState.authMethod || "email");
    fillDemoAnswers();
    setNote("onboarding-note", "Demo answers added. You can edit them before submitting.");
  });

  document.getElementById("onboarding-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    appState.onboarding = Object.fromEntries(formData.entries());

    try {
      setNote("onboarding-note", "Saving your profile and generating recommendations...");

      if (appState.authToken) {
        await apiRequest("/profile/onboarding", {
          method: "POST",
          body: JSON.stringify(mapProfileToBackend(appState.onboarding)),
        });

        const recommendations = await apiRequest("/career/recommend", {
          method: "POST",
          body: JSON.stringify({}),
        });
        appState.careerRecommendations = mapBackendRecommendations(recommendations.recommendations);
      }

      renderRecommendations();
      renderResume();
      setNote("onboarding-note", "Your profile is saved and your path is ready.", "success");
      setRoute("recommendations");
    } catch (error) {
      console.error("Failed to save onboarding:", error);
      appState.careerRecommendations = null;
      renderRecommendations();
      renderResume();
      setNote("onboarding-note", error.message || "Unable to save onboarding right now.", "error");
      setRoute("recommendations");
    }
  });

  document.getElementById("recommendation-cards").addEventListener("click", async (event) => {
    const button = event.target.closest(".choose-career");
    if (!button) {
      return;
    }
    await chooseCareer(button.dataset.careerId);
  });

  document.getElementById("task-columns").addEventListener("change", async (event) => {
    const checkbox = event.target.closest('input[type="checkbox"]');
    if (!checkbox) {
      return;
    }
    const taskId = checkbox.dataset.taskId;

    if (taskId && appState.authToken) {
      try {
        await apiRequest(`/tasks/${taskId}`, {
          method: "PATCH",
          body: JSON.stringify({
            status: checkbox.checked ? "done" : "pending",
          }),
        });
      } catch (error) {
        checkbox.checked = !checkbox.checked;
        console.error("Failed to update task:", error);
        return;
      }
    }

    if (checkbox.checked) {
      launchTaskConfetti(checkbox);
    }
  });

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      pushTeacherConversation(chip.textContent);
    });
  });

  document.getElementById("teacher-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.getElementById("teacher-input");
    const value = input.value.trim();
    if (!value) {
      return;
    }
    await pushTeacherConversation(value);
    input.value = "";
  });
}

async function pushTeacherConversation(question) {
  appState.teacherMessages.push({ role: "user", text: question });
  renderTeacher();

  let answer = answerPrompt(question);
  if (appState.authToken) {
    try {
      const response = await apiRequest("/ai/teacher", {
        method: "POST",
        body: JSON.stringify({
          question,
        }),
      });
      answer = response.answer;
    } catch (error) {
      console.error("AI teacher backend fallback:", error);
    }
  }

  appState.teacherMessages.push({ role: "ai", text: answer });
  renderTeacher();
}

async function init() {
  renderLandingFeatures();
  renderStudentFlow();
  renderRecommendations();
  renderDashboard();
  renderRoadmap();
  renderTasks();
  renderTeacher();
  renderResume();
  renderMentors();
  renderAbout();
  renderAuthMode();
  fillDemoAnswers();
  bindEvents();
  await restoreSession();
  renderRecommendations();
  renderDashboard();
  renderRoadmap();
  renderTasks();
  renderResume();
  setRoute("landing");
}

init();

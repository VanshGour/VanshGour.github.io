export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-agents",
    number: "01",
    title: "AI & Agentic Systems",
    subtitle: "Autonomous workflows, deterministic guardrails, and multilingual prompting.",
    items: [
      { name: "LLM APIs (Groq)", detail: "Low-latency inference & structured JSON outputs" },
      { name: "Tool & Function Calling", detail: "Schema validation, retries & fallbacks" },
      { name: "Scheduled Agent Loops", detail: "APScheduler autonomous follow-ups" },
      { name: "Human-Escalation Logic", detail: "Confidence thresholds & missed-SLA handoffs" },
      { name: "Hindi / Hinglish Prompting", detail: "Colloquial chat-to-task entity extraction" }
    ]
  },
  {
    id: "backend-data",
    number: "02",
    title: "Backend, APIs & Data",
    subtitle: "Reliable services, webhook ingestion, caching, and relational modeling.",
    items: [
      { name: "Python & FastAPI", detail: "Async REST services & Pydantic validation" },
      { name: "Java & Spring Boot", detail: "High-throughput services & JUnit testing" },
      { name: "PostgreSQL & SQLAlchemy", detail: "Relational schemas, indexing & transactions" },
      { name: "Redis", detail: "Multi-tier Cache-Aside & atomic Lua rate limiting" },
      { name: "WhatsApp Cloud API & Webhooks", detail: "Idempotent ingestion & stateful context" },
      { name: "JWT Auth & Bcrypt", detail: "Stateless authentication & access control" }
    ]
  },
  {
    id: "frontend",
    number: "03",
    title: "Frontend & Web",
    subtitle: "Clean, responsive interfaces built with modern component patterns.",
    items: [
      { name: "React", detail: "Stateful dashboards & interactive UI flows" },
      { name: "JavaScript & TypeScript", detail: "Typed reducers, async APIs & ES6+" },
      { name: "Tailwind CSS", detail: "Responsive design systems & layout precision" },
      { name: "HTML5 & CSS3", detail: "Semantic markup & accessible interfaces" }
    ]
  },
  {
    id: "cs-tooling",
    number: "04",
    title: "Core CS & Engineering Tooling",
    subtitle: "Computer science fundamentals paired with daily shipping workflows.",
    items: [
      { name: "Data Structures & Algorithms", detail: "150+ LeetCode problems solved" },
      { name: "Core CS Foundations", detail: "OOP, DBMS, Operating Systems & Computer Networks" },
      { name: "Docker & Compose", detail: "Containerized multi-service environments" },
      { name: "Git, GitHub, Postman & Maven", detail: "Version control, API verification & builds" },
      { name: "AI-Assisted Engineering", detail: "Spec-first workflows with Claude Code & Cursor" }
    ]
  }
];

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
    id: "backend-frameworks",
    number: "01",
    title: "Backend Frameworks & APIs",
    subtitle: "High-throughput services, stateless security, and structured API integration.",
    items: [
      { name: "Spring Boot & Spring Security", detail: "Java microservices, validation & JUnit testing" },
      { name: "FastAPI", detail: "Async Python REST APIs & Pydantic schemas" },
      { name: "REST APIs & JWT Auth", detail: "Stateless tokens, Bcrypt hashing & Postman suites" },
      { name: "LLM APIs (Groq)", detail: "Structured prompt engineering for real-time feedback" }
    ]
  },
  {
    id: "databases-caching",
    number: "02",
    title: "Databases & In-Memory",
    subtitle: "Relational schema design, query optimization, and distributed caching.",
    items: [
      { name: "PostgreSQL & SQLAlchemy", detail: "Relational models, unique indexing & constraints" },
      { name: "Redis", detail: "Multi-tier Cache-Aside & connection pooling" },
      { name: "Atomic Redis Lua Scripts", detail: "Distributed per-IP rate limiting" },
      { name: "SQL", detail: "Complex joins, schema design & query tuning" }
    ]
  },
  {
    id: "languages-frontend",
    number: "03",
    title: "Languages & Frontend",
    subtitle: "Core application languages and responsive web interfaces.",
    items: [
      { name: "Java & Python", detail: "Backend engineering, concurrency & scripting" },
      { name: "JavaScript, TypeScript & C++", detail: "Full-stack logic & systems programming" },
      { name: "React & Tailwind CSS", detail: "Component-driven SPAs & responsive layouts" },
      { name: "HTML5 & CSS3", detail: "Semantic markup & modern styling" }
    ]
  },
  {
    id: "devops-cs",
    number: "04",
    title: "Tools, DevOps & Core CS",
    subtitle: "Containerized deployments paired with computer science fundamentals.",
    items: [
      { name: "Docker & Compose", detail: "Multi-service local & production containers" },
      { name: "Git, GitHub, Postman & Maven", detail: "Version control, API verification & builds" },
      { name: "Data Structures & Algorithms", detail: "150+ LeetCode problems solved" },
      { name: "Core CS Concepts", detail: "OOP, DBMS, Computer Networks & Operating Systems" }
    ]
  }
];

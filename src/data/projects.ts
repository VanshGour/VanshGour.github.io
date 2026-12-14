export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  filterGroup: "ai" | "backend";
  tagline: string;
  description: string;
  metrics: string[];
  technologies: string[];
  features: string[];
  architectureDiagram?: string;
  architectureDetails: string;
  problem: string;
  approach: string;
  challenges: string[];
  learnings: string[];
  github?: string;
  repoStatus?: string;
  liveDemo?: string;
  type: "tasksaathi" | "careerpilot" | "urlshortener" | "dpi";
}

export const projects: Project[] = [
  {
    id: "tasksaathi",
    number: "01",
    title: "TaskSaathi",
    category: "AGENTIC AI / WHATSAPP AUTOMATION",
    filterGroup: "ai",
    tagline: "Autonomous Hindi/Hinglish WhatsApp agent that turns casual chat into tracked tasks and follows up without manual triggers.",
    description:
      "Spec-driven autonomous task agent integrating WhatsApp Business Cloud webhooks, Groq LLM structured outputs, PostgreSQL state persistence, and APScheduler for proactive reminders and human escalation.",
    metrics: ["Autonomous Scheduler", "Hindi/Hinglish NLU", "Schema-Validated"],
    technologies: [
      "Python",
      "FastAPI",
      "WhatsApp Business Cloud API",
      "Groq LLM API",
      "PostgreSQL",
      "APScheduler",
      "Docker"
    ],
    features: [
      "Hinglish Intent & Entity Extraction: Parses messages like \"bhai, kal tak kar dena\" into structured tasks with assignee, deadline, and priority.",
      "Autonomous Follow-Up Loop: APScheduler triggers reminders, follows up on overdue work, and escalates without manual intervention.",
      "Human-in-the-Loop Escalation: Routes tasks to a human reviewer when extraction confidence is low or a deadline is missed twice.",
      "Stateful Webhook Pipeline: Persists per-user conversation context and task lifecycle transitions in PostgreSQL.",
      "Resilience & Guardrails: Handles malformed LLM JSON, duplicate webhook deliveries, and ambiguous relative dates via schema validation, retries, and fallbacks.",
      "Containerized Handover: Packaged with Docker and reproducible setup documentation."
    ],
    architectureDiagram: `WhatsApp Webhook ──▶ FastAPI Ingestion (Idempotency Check)
                          │
                          ▼
               Groq LLM (Structured JSON)
               ├── Valid & High Confidence ──▶ PostgreSQL Task Store
               └── Malformed / Ambiguous   ──▶ Retry / Human Escalation
                          │
                          ▼
               APScheduler Background Loop
               ├── Proactive Reminders
               └── 2x Missed Deadline ──▶ Escalate to Lead`,
    architectureDetails:
      "Webhook-driven FastAPI service backed by PostgreSQL for idempotent event tracking and per-user conversation memory, paired with an APScheduler state machine for autonomous reminders and escalation.",
    problem:
      "Small operational teams coordinate work over informal Hindi/Hinglish WhatsApp threads where action items get buried, deadlines slip, and nobody manually updates a project board.",
    approach:
      "Wrote the specification first—defining inputs, agent actions, escalation thresholds, and evaluation criteria—before implementing structured JSON extraction with strict schema validation and deterministic fallback paths.",
    challenges: [
      "Resolving ambiguous Hinglish time expressions ('kal sham', 'parso tak') consistently into ISO timestamps",
      "Preventing duplicate task creation from retried WhatsApp Business Cloud webhook deliveries",
      "Recovering gracefully from malformed LLM responses without breaking user conversation state"
    ],
    learnings: [
      "Designing spec-first agent boundaries prevents prompt drift and silent failure modes",
      "Combining deterministic state machines (APScheduler + PostgreSQL) with probabilistic LLM extraction yields reliable autonomy",
      "Explicit confidence thresholds and escalation rules are essential for production trust"
    ],
    repoStatus: "Private / Active Build",
    type: "tasksaathi"
  },
  {
    id: "careerpilot-ai",
    number: "02",
    title: "CareerPilot AI",
    category: "FULL-STACK GENAI PLATFORM",
    filterGroup: "ai",
    tagline: "LLM-powered career copilot with ATS resume scoring, XYZ bullet rewriting, interview simulation, and application tracking.",
    description:
      "Full-stack generative AI platform built with FastAPI, React, PostgreSQL, and Groq LLM APIs to deliver structured resume diagnostics, bullet rewrites, and end-to-end job pipeline tracking.",
    metrics: ["0–100 ATS Audit", "JWT + Bcrypt Auth", "Dockerized Stack"],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "SQLAlchemy",
      "Groq LLM API",
      "JWT / Bcrypt",
      "Docker"
    ],
    features: [
      "Automated ATS Compatibility Scorer: Audits uploaded resumes (0–100) for formatting, section headers, and missing role keywords.",
      "AI Bullet-Point Rewriter: Transforms passive resume bullets into quantifiable, Google XYZ-style impact statements.",
      "Interview Question Simulator: Generates role-specific technical and behavioral prompts tailored to the candidate's profile.",
      "Application Pipeline Tracker: Full-stack Kanban workflow to track target roles, stages, and follow-ups.",
      "Stateless Auth & Persistence: SQLAlchemy PostgreSQL schema for users, resumes, and pipelines secured with JWT and Bcrypt.",
      "Containerized & Verified: Docker Compose environment with full REST endpoint coverage tested in Postman."
    ],
    architectureDiagram: `React Client ──▶ FastAPI REST Gateway (JWT Auth)
                       │
                       ├──▶ SQLAlchemy / PostgreSQL (Users, Resumes, Pipeline)
                       └──▶ Groq LLM Orchestrator
                            ├── ATS Scoring Rubric
                            ├── XYZ Bullet Rewriter
                            └── Interview Simulator`,
    architectureDetails:
      "Decoupled React SPA communicating with a FastAPI backend over stateless JWT-authenticated REST APIs, with SQLAlchemy ORM models in PostgreSQL and structured prompt templates targeting Groq inference.",
    problem:
      "Job seekers get generic, vague feedback from static keyword counters and lack an integrated workspace connecting resume tailoring to active application tracking.",
    approach:
      "Engineered structured prompt pipelines around Groq LLM APIs to return typed JSON diagnostics alongside a relational application tracker so feedback maps directly to target jobs.",
    challenges: [
      "Keeping LLM scoring outputs consistent and parseable across diverse user-uploaded resume layouts",
      "Isolating user-uploaded documents and pipeline data cleanly via stateless JWT auth middleware",
      "Coordinating Docker networking between FastAPI, React, and PostgreSQL containers"
    ],
    learnings: [
      "Structured prompting with clear rubrics produces dramatically more actionable feedback than open-ended generation",
      "Clean relational modeling in SQLAlchemy simplifies multi-entity tracking across resumes and applications",
      "Systematic Postman test collections catch edge-case validation bugs early"
    ],
    github: "https://github.com/VanshGour/CareerPilot-AI",
    type: "careerpilot"
  },
  {
    id: "url-shortener",
    number: "03",
    title: "Distributed URL Shortener",
    category: "HIGH-THROUGHPUT BACKEND",
    filterGroup: "backend",
    tagline: "Sub-20ms p95 redirect engine powered by multi-tier Redis Cache-Aside, atomic Lua rate limiting, and PostgreSQL.",
    description:
      "High-performance URL shortener engineered in Java and Spring Boot, handling 3,000+ req/s in k6 load tests while cutting database query load by 85%+ and reducing p95 redirect latency from 150ms to under 20ms.",
    metrics: ["<20ms p95 Latency", "3,000+ req/s (k6)", "85%+ DB Load Cut"],
    technologies: [
      "Java",
      "Spring Boot",
      "Redis",
      "PostgreSQL",
      "Docker",
      "JUnit",
      "k6"
    ],
    features: [
      "Multi-Tier Cache-Aside Pattern: Serves hot redirects directly from Redis, cutting PostgreSQL read load by 85%+.",
      "Sub-20ms p95 Redirects: Reduced tail latency from 150ms to <20ms under 3,000+ req/s synthetic k6 traffic.",
      "Atomic Redis Lua Rate Limiting: Distributed per-IP sliding/token rate limiter executed atomically inside Redis to prevent race conditions.",
      "Collision-Free Base62 Encoding: Deterministic short-code generation backed by relational constraints.",
      "Automated Verification: Covered with JUnit unit and integration tests plus Docker Compose orchestration."
    ],
    architectureDiagram: `Client Request ──▶ Spring Boot API
                        │
                        ├──▶ Redis Lua Script (Atomic IP Rate Limit)
                        │
                        ├──▶ Redis Cache Lookup
                        │    ├── HIT  ──▶ 302 Redirect (<20ms p95)
                        │    └── MISS ──▶ PostgreSQL ──▶ Populate Cache`,
    architectureDetails:
      "Spring Boot service layer enforcing distributed IP rate limits via atomic Redis Lua scripts, backed by a Cache-Aside read path over Redis and persistent Base62 storage in PostgreSQL.",
    problem:
      "Naive URL shorteners hit the relational database on every redirect and suffer race conditions in distributed rate limiters under burst load.",
    approach:
      "Implemented a multi-tier Redis Cache-Aside layer for read-heavy redirects and moved IP rate limiting into single-roundtrip atomic Lua scripts inside Redis, validating throughput with k6.",
    challenges: [
      "Eliminating check-then-act race conditions in concurrent per-IP rate limiting across requests",
      "Preventing cache-miss storms and guaranteeing collision-free Base62 short code allocation",
      "Benchmarking realistic tail latency (p95) under sustained 3,000+ req/s load with k6"
    ],
    learnings: [
      "Measuring p95/p99 latency with k6 exposes bottlenecks that average latency hides",
      "Atomic Redis Lua execution cleanly solves distributed counter consistency without heavy application locks",
      "Cache-Aside dramatically extends relational database headroom for read-skewed workloads"
    ],
    github: "https://github.com/VanshGour/url-shortener",
    type: "urlshortener"
  },
  {
    id: "dpi-engine",
    number: "04",
    title: "Deep Packet Inspection Engine",
    category: "SYSTEMS & NETWORKING / C++",
    filterGroup: "backend",
    tagline: "Multi-threaded C++ packet inspection pipeline with 5-tuple flow hashing, TLS SNI extraction, and rule filtering.",
    description:
      "Systems-level DPI engine parsing raw network frames across a multi-threaded Reader → Load Balancer → Fast Path → Output Writer pipeline to classify encrypted traffic via TLS ClientHello SNI inspection.",
    metrics: ["Multi-Threaded C++", "5-Tuple Flow Hash", "TLS SNI Inspection"],
    technologies: [
      "C++",
      "Multithreading",
      "PCAP Parsing",
      "TLS SNI Extraction",
      "TCP/IP Stack",
      "Mutex & CondVar Queues"
    ],
    features: [
      "Pipeline Concurrency Model: Dedicated Reader, Load Balancer, Fast Path workers, and Output Writer connected via thread-safe TSQueues.",
      "Consistent 5-Tuple Hashing: Pins bidirectional TCP/UDP flows to deterministic worker threads without cross-thread lock contention.",
      "TLS ClientHello SNI Parsing: Inspects binary TLS handshake extensions to identify target hostnames without decrypting payloads.",
      "Rule-Based Filtering Engine: Evaluates flow classifications against policy rules to forward or drop packets.",
      "Protocol Dissection: Decodes Ethernet, IPv4, TCP, and UDP headers cleanly from raw byte buffers."
    ],
    architectureDiagram: `PCAP Reader ──▶ Load Balancer (5-Tuple Hash)
                     │
         ┌───────────┼───────────┐
         ▼           ▼           ▼
   Fast Path 0  Fast Path 1  Fast Path N
   [IP/TCP Parse + TLS ClientHello SNI + Rules]
         │           │           │
         └───────────┼───────────┘
                     ▼
               Output Writer (Forward / Drop)`,
    architectureDetails:
      "Producer-consumer C++ architecture using bounded thread-safe queues (std::mutex + std::condition_variable) and 5-tuple flow affinity so per-connection state remains thread-local.",
    problem:
      "Modern traffic is TLS-encrypted, meaning port-based firewalls cannot tell which service a packet belongs to, while single-threaded packet parsing bottlenecks under load.",
    approach:
      "Built a multi-threaded C++ DPI pipeline that partitions packets by 5-tuple hash and parses TLS ClientHello SNI extensions inline to classify and filter flows safely.",
    challenges: [
      "Safely parsing variable-length Ethernet, IPv4, TCP, and TLS extension offsets from raw byte streams",
      "Maintaining flow affinity across worker threads without introducing global mutex bottlenecks",
      "Coordinating clean shutdown and queue draining across concurrent pipeline stages"
    ],
    learnings: [
      "Hands-on mastery of binary protocol framing, network byte order, and TLS handshake anatomy",
      "Flow-sharded concurrency keeps shared mutable state minimal in high-throughput pipelines",
      "Documenting architecture clearly is as important as the implementation itself"
    ],
    github: "https://github.com/VanshGour/Packet_analyzer",
    type: "dpi"
  }
];

export interface AdditionalRepo {
  name: string;
  stack: string;
  summary: string;
  url: string;
}

export const moreRepositories: AdditionalRepo[] = [
  {
    name: "TaskFlow",
    stack: "TypeScript · React · IndexedDB · WebSockets",
    summary: "Offline-first real-time Kanban board with deterministic reducer state, optimistic updates, and multi-tab sync.",
    url: "https://github.com/VanshGour/TaskFlow"
  },
  {
    name: "UPI Offline Mesh",
    stack: "Java · Spring Boot · Mesh Simulator",
    summary: "Backend & simulator for encrypted offline UPI payment hops settled once a relay node regains 4G connectivity.",
    url: "https://github.com/VanshGour/UPI_Without_Internet"
  },
  {
    name: "NeetCode & DSA Logs",
    stack: "Java · Algorithms · Data Structures",
    summary: "150+ algorithmic solutions organized by patterns across sliding window, trees, graphs, and dynamic programming.",
    url: "https://github.com/VanshGour/neetcode-submissions"
  }
];

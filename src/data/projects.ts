export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  filterGroup: "fullstack" | "backend";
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
  github: string;
  liveDemo?: string;
  type: "careerpilot" | "urlshortener" | "learnmate" | "mcpgateway";
}

export const projects: Project[] = [
  {
    id: "careerpilot-ai",
    number: "01",
    title: "CareerPilot AI",
    category: "FULL-STACK / PYTHON & REACT",
    filterGroup: "fullstack",
    tagline: "Full-stack AI career platform with automated ATS resume scoring, AI bullet rewriting, interview simulation, and application tracking.",
    description:
      "Architected with FastAPI (REST APIs) and React, integrating Groq LLM APIs with PostgreSQL (SQLAlchemy), stateless JWT/Bcrypt authentication, and Docker containerization.",
    metrics: ["ATS Scorer + XYZ", "JWT + Bcrypt Auth", "Dockerized Stack"],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "REST APIs",
      "LLM APIs"
    ],
    features: [
      "Full-Stack Architecture: FastAPI REST APIs paired with a responsive React workspace for end-to-end career prep.",
      "Automated ATS Scorer & Bullet Rewriter: Evaluates resumes and rewrites passive bullets using structured Groq LLM prompts.",
      "Interactive Interview Simulator: Generates tailored technical and behavioral interview prompts from user resume data.",
      "PostgreSQL Relational Modeling: SQLAlchemy models managing user accounts, uploaded resumes, and application status pipelines.",
      "Stateless Auth Security: Secured endpoints and private analysis history with stateless JWT tokens and Bcrypt password hashing.",
      "Docker & Postman Verified: Containerized backend and database services for local deployment and tested all REST routes in Postman."
    ],
    architectureDiagram: `React Client ──▶ FastAPI REST APIs (JWT + Bcrypt)
                       │
                       ├──▶ PostgreSQL (SQLAlchemy: Users, Resumes, Pipeline)
                       └──▶ Groq LLM APIs (Structured Prompt Engineering)
                            ├── ATS Resume Scorer
                            ├── AI Bullet Rewriter
                            └── Interview Question Simulator`,
    architectureDetails:
      "Decoupled React frontend communicating with FastAPI over stateless JWT-authenticated REST APIs, backed by PostgreSQL (SQLAlchemy) and structured Groq LLM prompt pipelines.",
    problem:
      "Job seekers receive generic feedback from basic keyword counters and lack a unified platform connecting resume analysis to interview prep and application tracking.",
    approach:
      "Combined structured Groq LLM prompt engineering with relational PostgreSQL pipeline tracking and stateless JWT/Bcrypt security inside Dockerized services.",
    challenges: [
      "Returning consistent, structured diagnostics from LLM inference across diverse uploaded resume formats",
      "Isolating user-uploaded resumes and analysis history cleanly behind stateless JWT middleware",
      "Orchestrating FastAPI, React, and PostgreSQL cleanly in Docker containers"
    ],
    learnings: [
      "Structured prompt rubrics produce significantly more actionable feedback than open-ended prompts",
      "Clean relational modeling in SQLAlchemy simplifies multi-entity tracking across users, resumes, and pipelines",
      "Systematic Postman test collections catch edge-case API validation bugs early"
    ],
    github: "https://github.com/VanshGour/CareerPilot-AI",
    type: "careerpilot"
  },
  {
    id: "url-shortener",
    number: "02",
    title: "Distributed URL Shortener",
    category: "HIGH-THROUGHPUT BACKEND / JAVA",
    filterGroup: "backend",
    tagline: "High-performance Java & Spring Boot URL shortener achieving sub-20ms p95 redirects with multi-tier Redis Cache-Aside and Lua rate limiting.",
    description:
      "Engineered in Java and Spring Boot with a multi-tier Redis Cache-Aside pattern (cutting DB query load by 85%+), collision-free Base62 PostgreSQL storage, atomic Redis Lua IP rate limiting, and JUnit tests.",
    metrics: ["<20ms p95 Latency", "85%+ DB Load Cut", "Atomic Lua Limiter"],
    technologies: [
      "Java",
      "Spring Boot",
      "Redis",
      "PostgreSQL",
      "Docker",
      "REST APIs",
      "JUnit"
    ],
    features: [
      "Sub-20ms p95 Redirects: Handled high-throughput redirect traffic with connection pooling and multi-tier Redis Cache-Aside.",
      "85%+ Database Load Reduction: Served hot URLs straight from Redis, offloading PostgreSQL under heavy read traffic.",
      "Collision-Free Base62 Schema: Persistent PostgreSQL schema with unique indexing for deterministic short-code mapping.",
      "Atomic Redis Lua Rate Limiting: Distributed per-IP rate limiting protecting redirect and short-link creation endpoints against abuse.",
      "JUnit & Docker Ready: Covered with automated JUnit unit and integration tests and packaged with Docker for production deployment."
    ],
    architectureDiagram: `Client Request ──▶ Spring Boot REST API
                        │
                        ├──▶ Redis Lua Script (Atomic Per-IP Rate Limit)
                        │
                        ├──▶ Redis Cache-Aside (Connection Pool)
                        │    ├── HIT  ──▶ Redirect (<20ms p95)
                        │    └── MISS ──▶ PostgreSQL (Base62 Unique Index) ──▶ Backfill`,
    architectureDetails:
      "Spring Boot API enforcing distributed per-IP rate limits via atomic Redis Lua scripts, backed by a pooled Redis Cache-Aside read layer and collision-free Base62 PostgreSQL persistence.",
    problem:
      "Direct database lookups on every redirect create high tail latency under burst load, while naive application-level rate limiters suffer from race conditions.",
    approach:
      "Built a pooled multi-tier Redis Cache-Aside path for hot URLs and executed distributed IP rate limiting inside single-roundtrip atomic Redis Lua scripts.",
    challenges: [
      "Eliminating race conditions in distributed per-IP rate limit counters under concurrent bursts",
      "Guaranteeing collision-free Base62 short-code generation with unique database indexing",
      "Tuning Redis connection pooling and Cache-Aside eviction to keep p95 latency under 20ms"
    ],
    learnings: [
      "Atomic Redis Lua execution cleanly solves distributed rate-limit consistency without heavy locks",
      "Cache-Aside with connection pooling dramatically extends relational database headroom",
      "Automated JUnit integration tests against containerized Redis/PostgreSQL prevent subtle regressions"
    ],
    github: "https://github.com/VanshGour/url-shortener",
    type: "urlshortener"
  },
  {
    id: "learnmate-ai-tutor",
    number: "03",
    title: "LearnMate — Personalized AI Tutor",
    category: "FULL-STACK & AI / HYBRID RAG",
    filterGroup: "fullstack",
    tagline: "Privacy-first Personalized Local AI Tutor with Hybrid RAG (BM25 + Dense Vector RRF), Ollama local inference, and SM-2 spaced repetition.",
    description:
      "Built with FastAPI, React, TypeScript, SQLite/SQLAlchemy, and Redis Cache-Aside—combining multi-modal study ingestion, BM25 + 128d vector RRF retrieval (100% top-3 topic relevance, 8.18ms cached search), and SM-2 spaced repetition.",
    metrics: ["8.18ms Cached Search", "100% Top-3 RAG Hit", "SM-2 + Local Ollama"],
    technologies: [
      "Python 3.11",
      "FastAPI",
      "React 18",
      "TypeScript",
      "SQLAlchemy",
      "Redis",
      "Ollama",
      "pytest"
    ],
    features: [
      "Hybrid RAG Retrieval Engine: Fuses BM25 lexical search and dense cosine embeddings via Reciprocal Rank Fusion (RRF) with 100% top-3 relevance across 8 topic suites.",
      "Redis Cache-Aside Acceleration: Cut API search latency from 1347.03 ms cold to 8.18 ms cached (164.7x speedup) with TTL fallback.",
      "SM-2 Spaced Repetition & Syllabus Tree: SuperMemo-2 scheduling paired with recursive adjacency-list syllabus topics and bottom-up mastery rollup.",
      "Multi-Modal Ingestion: Chunks PDFs, URLs, raw text, and images locally via overlapping text splitters.",
      "Local-First Inference: Auto-detects Ollama (Llama 3.1 / Qwen / Vision) with OpenAI-compatible and deterministic offline fallbacks.",
      "Tested & Deployed: Covered by pytest suites, GitHub Actions CI, Docker Compose, and live Vercel deployment."
    ],
    architectureDiagram: `React + TS UI ──▶ FastAPI REST API ──▶ Redis Cache-Aside (8.18ms hit)
                       │
                       ├──▶ Multi-Modal Ingestion (PDF, URL, Text, Image) ──▶ SQLite
                       ├──▶ Hybrid RAG (BM25 + Dense Cosine + RRF)
                       ├──▶ Local LLM Client (Ollama / OpenAI / Fallback)
                       └──▶ SM-2 Spaced Repetition + Bottom-Up Mastery Tree`,
    architectureDetails:
      "FastAPI service orchestrating local multi-modal ingestion into SQLite (SQLAlchemy 2), fused BM25 + dense embedding retrieval via RRF, Redis Cache-Aside acceleration, and SM-2 mastery scheduling.",
    problem:
      "Generic cloud chatbots hallucinate outside syllabus context, leak personal study notes, and fail to track long-term memory retention across topics.",
    approach:
      "Combined local Hybrid RAG (BM25 + dense cosine + RRF) with a hierarchical SM-2 spaced repetition engine and local Ollama inference, keeping notes private and latency low via Redis caching.",
    challenges: [
      "Balancing lexical exact-match terms (definitions, formulas) with semantic similarity via RRF tuning",
      "Propagating bottom-up mastery percentages cleanly across nested adjacency-list syllabus nodes",
      "Keeping the system functional offline even when local Ollama models aren't running"
    ],
    learnings: [
      "Benchmarking retrieval quality (100% top-3 hit rate) and cold vs cached latency (164.7x) validates architectural choices quantitatively",
      "Hybrid BM25 + dense vector RRF outperforms single-retriever RAG on technical study material",
      "Deterministic fallback paths make local AI applications resilient across diverse developer setups"
    ],
    github: "https://github.com/VanshGour/learnmate-local-ai-tutor",
    liveDemo: "https://learnmate-local-ai-tutor.vercel.app",
    type: "learnmate"
  },
  {
    id: "mcp-security-gateway",
    number: "04",
    title: "MCP HITL Security Gateway",
    category: "AI INFRASTRUCTURE & SECURITY / MCP",
    filterGroup: "backend",
    tagline: "Policy-enforced Model Context Protocol (MCP) server with JWT-authenticated Human-in-the-Loop approvals, HMAC-SHA256 TOCTOU defense, and hash-chained audit logs.",
    description:
      "Production-grade MCP Server & Security Control Plane built with the official MCP SDK, FastAPI, WebSockets, PyJWT, and Redis—evaluating tool risk in 3.88ms p95 and preventing TOCTOU argument tampering.",
    metrics: ["3.88ms p95 Policy", "HMAC-SHA256 TOCTOU", "SHA-256 Audit Chain"],
    technologies: [
      "Python 3.11",
      "MCP SDK",
      "FastAPI",
      "WebSockets",
      "PyJWT",
      "Redis",
      "React 18",
      "pytest"
    ],
    features: [
      "Real MCP Protocol Control Plane: Intercepts stdio and API `tools/call` requests from Claude, Cursor, or Antigravity hosts via official MCPServer SDK.",
      "Declarative + AST/Regex Policy Engine: Evaluates LOW / HIGH / CRITICAL risk in 1.44ms mean (3.88ms p95) with SQL mutation, path-traversal, and shell guards.",
      "Cryptographic TOCTOU Protection: Verifies single-use, TTL-bound HMAC-SHA256 approval tokens and canonical SHA-256 argument hash matches before execution.",
      "Live WebSocket Reviewer Console: Pushes approval prompts in real time (108.76ms mean broadcast across 50 clients) to JWT-authenticated reviewers.",
      "Tamper-Evident Audit Chain: Records every tool decision in a verifiable SHA-256 hash-chained audit log (1,000+ entries verified in 36.86ms).",
      "Tested & Rate-Limited: Redis sliding-window rate limiting and pytest coverage for TOCTOU defense, auth enforcement, and tamper detection."
    ],
    architectureDiagram: `AI Host (Claude / Cursor) ◀──MCP──▶ MCPServer (mcp v2 SDK)
                                         │
                                         ▼
                            Pydantic + Canonical SHA-256 Hash
                                         │
                                         ▼
                            Risk Policy (ALLOW / REQUIRE_APPROVAL / DENY)
                            ├── LOW  ──▶ Execute Tool
                            └── HIGH ──▶ WebSocket HITL Console (JWT Auth)
                                         │ [HMAC Token + Hash Match]
                                         ▼
                            Execute ──▶ SHA-256 Hash-Chained Audit Log`,
    architectureDetails:
      "Official Python MCPServer wrapping tool invocations in strict Pydantic validation, canonical SHA-256 argument hashing, policy classification, WebSocket HITL approval gating, and hash-chained audit logging.",
    problem:
      "Autonomous AI agents wired to MCP tools (GitHub, databases, filesystems) can execute destructive or tampered tool calls without human oversight or verifiable audit trails.",
    approach:
      "Built a 6-step HITL gateway that binds every human approval cryptographically via HMAC-SHA256 to the exact canonical SHA-256 argument digest, blocking TOCTOU mutation attacks.",
    challenges: [
      "Preventing Time-of-Check-to-Time-of-Use (TOCTOU) attacks where tool arguments change after human approval",
      "Fanning out approval queue updates to concurrent WebSocket reviewer consoles with low latency",
      "Detecting any retrospective tampering across 1,000+ persisted audit log records cleanly"
    ],
    learnings: [
      "Canonical JSON serialization before SHA-256 hashing is critical for deterministic signature verification",
      "Single-use, TTL-scoped HMAC approval tokens eliminate replay risks in agentic workflows",
      "Security control planes should ship with reproducible benchmarks and adversarial pytest suites"
    ],
    github: "https://github.com/VanshGour/mcp-hitl-security-gateway",
    type: "mcpgateway"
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
  },
  {
    name: "CS Fundamentals",
    stack: "OOP · DBMS · OS · Networks",
    summary: "Structured reference notes and core computer science implementations built during B.Tech coursework.",
    url: "https://github.com/VanshGour/CS-Fundamentals"
  }
];

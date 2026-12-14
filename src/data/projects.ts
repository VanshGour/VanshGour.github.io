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
  type: "careerpilot" | "urlshortener" | "dpi" | "taskflow";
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
    id: "dpi-engine",
    number: "03",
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
      "Modern traffic is TLS-encrypted, meaning port-based firewalls cannot identify application services, while single-threaded packet parsing bottlenecks under load.",
    approach:
      "Built a multi-threaded C++ DPI pipeline that partitions packets by 5-tuple hash and parses TLS ClientHello SNI extensions inline to classify and filter flows.",
    challenges: [
      "Safely parsing variable-length Ethernet, IPv4, TCP, and TLS extension offsets from raw byte streams",
      "Maintaining flow affinity across worker threads without introducing global mutex bottlenecks",
      "Coordinating clean shutdown and queue draining across concurrent pipeline stages"
    ],
    learnings: [
      "Hands-on mastery of binary protocol framing, network byte order, and TLS handshake anatomy",
      "Flow-sharded concurrency keeps shared mutable state minimal in high-throughput pipelines",
      "Documenting system boundaries clearly makes low-level C++ pipelines easy to maintain"
    ],
    github: "https://github.com/VanshGour/Packet_analyzer",
    type: "dpi"
  },
  {
    id: "taskflow",
    number: "04",
    title: "TaskFlow Kanban Board",
    category: "FULL-STACK / TYPESCRIPT & REACT",
    filterGroup: "fullstack",
    tagline: "Offline-first real-time task board with deterministic typed reducers, IndexedDB persistence, and multi-tab WebSocket sync.",
    description:
      "React and TypeScript Kanban application engineered for instant optimistic state updates, automatic rollback recovery, local IndexedDB persistence, and cross-tab synchronization.",
    metrics: ["Offline-First", "IndexedDB + WS", "Typed Reducer"],
    technologies: [
      "TypeScript",
      "React",
      "IndexedDB",
      "WebSockets",
      "useReducer",
      "Accessibility"
    ],
    features: [
      "Typed Reducer State Machine: Deterministic state transitions (ADD_TASK, EDIT_TASK, DELETE_TASK, MOVE_TASK, RESTORE_STATE).",
      "Offline-First IndexedDB Persistence: Queues mutations locally when offline and reconciles automatically upon reconnection.",
      "Optimistic UI & Rollback: Updates board columns instantaneously with clean fallback recovery on sync failure.",
      "Real-Time Multi-Tab Sync: Synchronizes board state cleanly across open browser tabs via WebSockets."
    ],
    architectureDiagram: `UI Action ──▶ Typed Reducer (Optimistic State)
                   │
                   ├──▶ IndexedDB Local Store (Offline Queue)
                   └──▶ WebSocket Sync (Multi-Tab Broadcast)`,
    architectureDetails:
      "Deterministic TypeScript reducer driving optimistic React updates backed by IndexedDB local storage and WebSocket cross-tab synchronization.",
    problem:
      "Browser-based productivity tools often lose edits or stall UI interactions when network connectivity drops or across multiple open tabs.",
    approach:
      "Modeled every task mutation as a pure typed reducer action persisted in IndexedDB first, then broadcast asynchronously over WebSockets.",
    challenges: [
      "Preventing state drift between queued offline mutations and incoming remote updates",
      "Ensuring full keyboard and screen-reader accessibility across drag/move workflows"
    ],
    learnings: [
      "Deterministic action logs make optimistic rollback and offline replay straightforward",
      "Local-first persistence dramatically improves perceived responsiveness"
    ],
    github: "https://github.com/VanshGour/TaskFlow",
    type: "taskflow"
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

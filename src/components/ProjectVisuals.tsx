import React, { useState } from "react";
import { ShieldCheck, ShieldAlert, CheckCircle2 } from "lucide-react";

/* -------------------------------------------------------------
   1. CAREERPILOT AI — ATS AUDIT & XYZ BULLET REWRITER
------------------------------------------------------------- */
export const CareerPilotVisual: React.FC = () => {
  const [mode, setMode] = useState<"before" | "after">("after");

  const checks = [
    { label: "Impact Verbs", score: "24/25" },
    { label: "Quantified Results", score: "23/25" },
    { label: "Section Structure", score: "22/25" },
    { label: "Role Keywords", score: "20/25" }
  ];

  return (
    <div className="rounded-2xl bg-[#F7F4EF] border border-[#E7E1D8] p-4 sm:p-5 flex flex-col justify-between min-h-[280px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E1D8]">
        <span className="font-mono text-[11px] text-[#57534E] uppercase tracking-wider">
          ATS Audit &amp; XYZ Rewriter
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
              mode === "before"
                ? "bg-[#141210] text-white"
                : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
            }`}
          >
            Original Bullet
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
              mode === "after"
                ? "bg-[#EA580C] text-white"
                : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
            }`}
          >
            XYZ Rewrite
          </button>
        </div>
      </div>

      <div className="space-y-3 my-auto">
        <div className="p-3.5 rounded-xl bg-white border border-[#E7E1D8]">
          <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
            <span className="text-[#78716C]">
              {mode === "before" ? "PASSIVE DRAFT" : "GOOGLE XYZ OUTPUT"}
            </span>
            <span className={mode === "before" ? "text-amber-700 font-semibold" : "text-emerald-700 font-semibold"}>
              {mode === "before" ? "ATS Score: 58/100" : "ATS Score: 89/100"}
            </span>
          </div>
          <p className="text-xs text-[#292524] leading-relaxed">
            {mode === "before"
              ? '"Worked on backend caching with Redis to make the URL shortener faster for users."'
              : '"Reduced p95 redirect latency to <20ms under high-throughput traffic by implementing a multi-tier Redis Cache-Aside layer with connection pooling, cutting PostgreSQL query load by 85%+."'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {checks.map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#E7E1D8] font-mono text-[10px]"
            >
              <span className="text-[#57534E]">{c.label}</span>
              <span className="text-[#141210] font-semibold">{c.score}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#E7E1D8] flex items-center justify-between font-mono text-[10px] text-[#78716C]">
        <span>AUTH: STATELESS JWT + BCRYPT</span>
        <span>ORM: SQLALCHEMY / PGSQL</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------
   2. URL SHORTENER — REDIS CACHE-ASIDE & LUA RATE LIMITER
------------------------------------------------------------- */
export const UrlShortenerVisual: React.FC = () => {
  const scenarios = {
    hit: {
      label: "Cache HIT",
      latency: "<20ms p95",
      badgeClass: "text-emerald-700 font-semibold",
      steps: [
        { node: "Spring Boot API", detail: "GET /r/x9K2m", active: true },
        { node: "Redis Lua Limiter", detail: "Atomic IP check: ALLOW", active: true },
        { node: "Redis Cache-Aside", detail: "HIT -> return pooled URL", active: true },
        { node: "PostgreSQL", detail: "Skipped (85%+ DB load cut)", active: false }
      ]
    },
    miss: {
      label: "Cache MISS",
      latency: "42ms",
      badgeClass: "text-sky-700 font-semibold",
      steps: [
        { node: "Spring Boot API", detail: "GET /r/b4Q8z", active: true },
        { node: "Redis Lua Limiter", detail: "Atomic IP check: ALLOW", active: true },
        { node: "Redis Cache-Aside", detail: "MISS -> fallback to DB", active: true },
        { node: "PostgreSQL", detail: "Base62 unique index + backfill", active: true }
      ]
    },
    limited: {
      label: "Rate Limited",
      latency: "3ms",
      badgeClass: "text-[#C2410C] font-semibold",
      steps: [
        { node: "Spring Boot API", detail: "Burst IP detected", active: true },
        { node: "Redis Lua Limiter", detail: "Atomic script -> HTTP 429", active: true },
        { node: "Redis Cache-Aside", detail: "Short-circuited", active: false },
        { node: "PostgreSQL", detail: "Protected (0 DB queries)", active: false }
      ]
    }
  };

  const [scenario, setScenario] = useState<"hit" | "miss" | "limited">("hit");
  const current = scenarios[scenario];

  return (
    <div className="rounded-2xl bg-[#F7F4EF] border border-[#E7E1D8] p-4 sm:p-5 flex flex-col justify-between min-h-[280px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E1D8]">
        <span className="font-mono text-[11px] text-[#57534E] uppercase tracking-wider">
          Cache-Aside &amp; Lua Path
        </span>
        <div className="flex items-center gap-1">
          {(["hit", "miss", "limited"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                scenario === key
                  ? "bg-[#EA580C] text-white"
                  : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
              }`}
            >
              {scenarios[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 my-auto">
        {current.steps.map((s) => (
          <div
            key={s.node}
            className={`flex items-center justify-between px-3 py-2 rounded-xl border font-mono text-[11px] transition-colors ${
              s.active
                ? "bg-white border-[#DDD5C9] text-[#141210]"
                : "bg-[#EFEBE4] border-transparent text-[#A8A29E]"
            }`}
          >
            <span className="font-semibold">{s.node}</span>
            <span className="text-[10px] text-right">{s.detail}</span>
          </div>
        ))}
      </div>

      <div className="pt-3 mt-3 border-t border-[#E7E1D8] flex items-center justify-between font-mono text-[10px]">
        <span className="text-[#78716C]">POOLING + BASE62 + JUNIT</span>
        <span className={current.badgeClass}>LATENCY: {current.latency}</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------
   3. LEARNMATE — HYBRID RAG (BM25 + VECTOR RRF) & SM-2 TUTOR
------------------------------------------------------------- */
export const LearnMateVisual: React.FC = () => {
  const [tab, setTab] = useState<"rag" | "sm2">("rag");

  return (
    <div className="rounded-2xl bg-[#F7F4EF] border border-[#E7E1D8] p-4 sm:p-5 flex flex-col justify-between min-h-[280px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E1D8]">
        <span className="font-mono text-[11px] text-[#57534E] uppercase tracking-wider">
          Hybrid RAG &amp; SM-2 Engine
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab("rag")}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
              tab === "rag"
                ? "bg-[#EA580C] text-white"
                : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
            }`}
          >
            Hybrid RAG (RRF)
          </button>
          <button
            type="button"
            onClick={() => setTab("sm2")}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
              tab === "sm2"
                ? "bg-[#EA580C] text-white"
                : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
            }`}
          >
            SM-2 Scheduler
          </button>
        </div>
      </div>

      {tab === "rag" ? (
        <div className="space-y-2.5 my-auto font-mono text-[11px]">
          <div className="p-3 rounded-xl bg-white border border-[#E7E1D8]">
            <div className="flex items-center justify-between text-[10px] text-[#78716C] mb-1">
              <span>RETRIEVAL PIPELINE (567 CHUNKS)</span>
              <span className="text-emerald-700 font-semibold">100% TOP-3 HIT</span>
            </div>
            <p className="text-xs text-[#141210] font-semibold">
              BM25 Lexical + 128d Cosine ──▶ RRF Fusion
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block">COLD SEARCH</span>
              <span className="text-[#57534E] font-semibold">1,347.03 ms</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block">REDIS CACHE-ASIDE</span>
              <span className="text-emerald-700 font-bold">8.18 ms (164.7x)</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 my-auto font-mono text-[11px]">
          <div className="p-3 rounded-xl bg-white border border-[#E7E1D8]">
            <span className="text-[10px] text-[#78716C] block mb-1">
              ACTIVE RECALL: &quot;Explain B+ Tree Split&quot;
            </span>
            <p className="text-xs text-[#141210]">
              Grade: <strong className="text-emerald-700">4 (Good)</strong> · Ease: 2.50 · Next: 6 days
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block">TOPIC ROLLUP</span>
              <span className="text-[#141210] font-semibold">DBMS: 84% Mastery</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block">INFERENCE MODE</span>
              <span className="text-[#EA580C] font-semibold">Ollama Local</span>
            </div>
          </div>
        </div>
      )}

      <div className="pt-3 mt-3 border-t border-[#E7E1D8] flex items-center justify-between font-mono text-[10px] text-[#78716C]">
        <span>CORPUS: 10.14 MS/DOC</span>
        <span>PRIVACY-FIRST LOCAL STORE</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------
   4. MCP HITL SECURITY GATEWAY — POLICY & TOCTOU INSPECTOR
------------------------------------------------------------- */
export const McpGatewayVisual: React.FC = () => {
  const scenarios = {
    low: {
      label: "LOW Risk",
      tool: "fs.read_file({ path: 'README.md' })",
      decision: "ALLOW",
      detail: "Schema + SHA-256 digest validated · Auto-executed",
      metric: "1.44 ms mean (3.88 ms p95)",
      tone: "text-emerald-700"
    },
    high: {
      label: "HIGH (HITL)",
      tool: "github.merge_pr({ repo: 'api', pr: 42 })",
      decision: "REQUIRE_APPROVAL",
      detail: "Pushed via WebSocket (JWT) · HMAC-SHA256 verified",
      metric: "Hash-chained audit entry #1042",
      tone: "text-[#EA580C]"
    },
    toctou: {
      label: "TOCTOU Tamper",
      tool: "db.query({ sql: 'DROP TABLE users;' })",
      decision: "DENY",
      detail: "SQL mutation guard + SHA-256 argument mismatch blocked",
      metric: "Execution aborted · Logged",
      tone: "text-[#C2410C]"
    }
  };

  const [mode, setMode] = useState<"low" | "high" | "toctou">("high");
  const cur = scenarios[mode];

  return (
    <div className="rounded-2xl bg-[#F7F4EF] border border-[#E7E1D8] p-4 sm:p-5 flex flex-col justify-between min-h-[280px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E1D8]">
        <span className="font-mono text-[11px] text-[#57534E] uppercase tracking-wider">
          MCP Policy &amp; HITL Gate
        </span>
        <div className="flex items-center gap-1">
          {(["low", "high", "toctou"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                mode === key
                  ? "bg-[#EA580C] text-white"
                  : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
              }`}
            >
              {scenarios[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 my-auto font-mono text-[11px]">
        <div className="p-3 rounded-xl bg-white border border-[#E7E1D8]">
          <span className="text-[10px] text-[#78716C] block mb-1">MCP TOOLS/CALL PAYLOAD</span>
          <span className="text-[#141210] font-medium break-all">{cur.tool}</span>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E7E1D8]">
          <div className="flex items-center justify-between mb-1">
            <span className={`inline-flex items-center gap-1.5 font-bold ${cur.tone}`}>
              {mode === "toctou" ? (
                <ShieldAlert className="w-3.5 h-3.5" />
              ) : mode === "high" ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              {cur.decision}
            </span>
          </div>
          <p className="text-[10px] text-[#57534E]">{cur.detail}</p>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#E7E1D8] flex items-center justify-between font-mono text-[10px] text-[#78716C]">
        <span>AUDIT CHAIN: 36.86 MS (1K+)</span>
        <span className={`${cur.tone} font-semibold`}>{cur.metric}</span>
      </div>
    </div>
  );
};

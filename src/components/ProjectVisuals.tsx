import React, { useState } from "react";
import { ArrowRight, Wifi, WifiOff } from "lucide-react";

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
   3. DPI ENGINE — MULTI-THREADED PACKET PIPELINE INSPECTOR
------------------------------------------------------------- */
export const DpiVisual: React.FC = () => {
  const flows = [
    {
      label: "TLS (Allowed)",
      tuple: "192.168.1.14:51842 -> 142.250.190.46:443",
      sni: "github.com",
      worker: "FastPath #2 (hash % 4)",
      verdict: "FORWARD"
    },
    {
      label: "TLS (Blocked)",
      tuple: "192.168.1.14:51910 -> 104.244.42.65:443",
      sni: "blocked-social.example",
      worker: "FastPath #1 (hash % 4)",
      verdict: "DROP"
    },
    {
      label: "DNS Query",
      tuple: "192.168.1.14:60211 -> 8.8.8.8:53",
      sni: "N/A (UDP Payload)",
      worker: "FastPath #0 (hash % 4)",
      verdict: "FORWARD"
    }
  ];

  const [idx, setIdx] = useState(0);
  const flow = flows[idx];

  return (
    <div className="rounded-2xl bg-[#F7F4EF] border border-[#E7E1D8] p-4 sm:p-5 flex flex-col justify-between min-h-[280px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E1D8]">
        <span className="font-mono text-[11px] text-[#57534E] uppercase tracking-wider">
          C++ DPI Pipeline Trace
        </span>
        <div className="flex items-center gap-1">
          {flows.map((f, i) => (
            <button
              key={f.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                idx === i
                  ? "bg-[#EA580C] text-white"
                  : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 my-auto font-mono text-[11px]">
        <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
          <span className="text-[10px] text-[#78716C] block">5-TUPLE FLOW</span>
          <span className="text-[#141210] font-medium">{flow.tuple}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-[#57534E]">
          <span className="px-2 py-1 rounded-md bg-white border border-[#E7E1D8]">Reader</span>
          <ArrowRight className="w-3 h-3 text-[#A8A29E]" />
          <span className="px-2 py-1 rounded-md bg-white border border-[#E7E1D8]">LB Hash</span>
          <ArrowRight className="w-3 h-3 text-[#A8A29E]" />
          <span className="px-2 py-1 rounded-md bg-white border border-[#E7E1D8] text-[#141210] font-semibold">
            {flow.worker}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
            <span className="text-[10px] text-[#78716C] block">TLS SNI / PARSE</span>
            <span className="text-[#141210]">{flow.sni}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-[#E7E1D8]">
            <span className="text-[10px] text-[#78716C] block">POLICY ACTION</span>
            <span className={flow.verdict === "DROP" ? "text-[#C2410C] font-bold" : "text-emerald-700 font-bold"}>
              {flow.verdict}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#E7E1D8] flex items-center justify-between font-mono text-[10px] text-[#78716C]">
        <span>QUEUE: TSQUEUE (MUTEX + CONDVAR)</span>
        <span>LOCK-LOCAL FLOW STATE</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------
   4. TASKFLOW — OFFLINE-FIRST INDEXEDDB & REDUCER SYNC
------------------------------------------------------------- */
export const TaskFlowVisual: React.FC = () => {
  const [offline, setOffline] = useState(false);

  const actions = offline
    ? [
        { type: "MOVE_TASK", payload: "card_14 -> In Progress", state: "QUEUED_IDB" },
        { type: "ADD_TASK", payload: "Add Redis Lua test", state: "QUEUED_IDB" }
      ]
    : [
        { type: "MOVE_TASK", payload: "card_14 -> In Progress", state: "SYNCED_WS" },
        { type: "ADD_TASK", payload: "Add Redis Lua test", state: "SYNCED_WS" }
      ];

  return (
    <div className="rounded-2xl bg-[#F7F4EF] border border-[#E7E1D8] p-4 sm:p-5 flex flex-col justify-between min-h-[280px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E7E1D8]">
        <span className="font-mono text-[11px] text-[#57534E] uppercase tracking-wider">
          Offline-First Reducer Log
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setOffline(false)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
              !offline
                ? "bg-[#EA580C] text-white"
                : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
            }`}
          >
            <Wifi className="w-3 h-3" />
            <span>Online</span>
          </button>
          <button
            type="button"
            onClick={() => setOffline(true)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
              offline
                ? "bg-[#EA580C] text-white"
                : "bg-white border border-[#E7E1D8] text-[#57534E] hover:text-[#141210]"
            }`}
          >
            <WifiOff className="w-3 h-3" />
            <span>Offline</span>
          </button>
        </div>
      </div>

      <div className="space-y-2.5 my-auto font-mono text-[11px]">
        {actions.map((act) => (
          <div
            key={act.type}
            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E1D8]"
          >
            <div>
              <span className="text-[#141210] font-semibold block">{act.type}</span>
              <span className="text-[10px] text-[#57534E]">{act.payload}</span>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                offline
                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                  : "bg-emerald-50 text-emerald-800 border border-emerald-200"
              }`}
            >
              {act.state}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-3 mt-3 border-t border-[#E7E1D8] flex items-center justify-between font-mono text-[10px] text-[#78716C]">
        <span>STORE: INDEXEDDB + USEREDUCER</span>
        <span className={offline ? "text-amber-700 font-semibold" : "text-emerald-700 font-semibold"}>
          {offline ? "LOCAL OPTIMISTIC MODE" : "MULTI-TAB WS SYNCED"}
        </span>
      </div>
    </div>
  );
};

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
    <div className="rounded-xl bg-[#060608] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between min-h-[290px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.07]">
        <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
          ATS Audit &amp; XYZ Rewriter
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`px-2.5 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
              mode === "before"
                ? "bg-white/15 text-white"
                : "bg-white/[0.04] text-zinc-400 hover:text-white"
            }`}
          >
            Original Bullet
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`px-2.5 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
              mode === "after"
                ? "bg-[#E50914] text-white"
                : "bg-white/[0.04] text-zinc-400 hover:text-white"
            }`}
          >
            XYZ Rewrite
          </button>
        </div>
      </div>

      <div className="space-y-3 my-auto">
        <div className="p-3 rounded-lg bg-white/[0.025] border border-white/[0.06]">
          <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
            <span className="text-zinc-500">
              {mode === "before" ? "PASSIVE DRAFT" : "GOOGLE XYZ OUTPUT"}
            </span>
            <span className={mode === "before" ? "text-amber-400" : "text-emerald-400"}>
              {mode === "before" ? "ATS Score: 58/100" : "ATS Score: 89/100"}
            </span>
          </div>
          <p className="text-xs text-zinc-200 leading-relaxed">
            {mode === "before"
              ? '"Worked on backend caching with Redis to make the URL shortener faster for users."'
              : '"Reduced p95 redirect latency to <20ms under high-throughput traffic by implementing a multi-tier Redis Cache-Aside layer with connection pooling, cutting PostgreSQL query load by 85%+."'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {checks.map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-black/50 border border-white/[0.05] font-mono text-[10px]"
            >
              <span className="text-zinc-400">{c.label}</span>
              <span className="text-white font-semibold">{c.score}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px] text-zinc-500">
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
      badgeClass: "text-emerald-400",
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
      badgeClass: "text-sky-400",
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
      badgeClass: "text-amber-400",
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
    <div className="rounded-xl bg-[#060608] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between min-h-[290px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.07]">
        <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
          Cache-Aside &amp; Lua Path
        </span>
        <div className="flex items-center gap-1">
          {(["hit", "miss", "limited"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              className={`px-2 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                scenario === key
                  ? "bg-[#E50914] text-white"
                  : "bg-white/[0.04] text-zinc-400 hover:text-white"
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
            className={`flex items-center justify-between px-3 py-2 rounded-lg border font-mono text-[11px] transition-colors ${
              s.active
                ? "bg-white/[0.03] border-white/[0.12] text-white"
                : "bg-black/30 border-white/[0.04] text-zinc-600"
            }`}
          >
            <span className="font-semibold">{s.node}</span>
            <span className="text-[10px] text-right">{s.detail}</span>
          </div>
        ))}
      </div>

      <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px]">
        <span className="text-zinc-500">POOLING + BASE62 + JUNIT</span>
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
    <div className="rounded-xl bg-[#060608] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between min-h-[290px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.07]">
        <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
          C++ DPI Pipeline Trace
        </span>
        <div className="flex items-center gap-1">
          {flows.map((f, i) => (
            <button
              key={f.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                idx === i
                  ? "bg-[#E50914] text-white"
                  : "bg-white/[0.04] text-zinc-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 my-auto font-mono text-[11px]">
        <div className="p-2.5 rounded-lg bg-white/[0.025] border border-white/[0.06]">
          <span className="text-[10px] text-zinc-500 block">5-TUPLE FLOW</span>
          <span className="text-white">{flow.tuple}</span>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-zinc-400">
          <span className="px-2 py-1 rounded bg-white/[0.03] border border-white/[0.06]">Reader</span>
          <ArrowRight className="w-3 h-3 text-zinc-600" />
          <span className="px-2 py-1 rounded bg-white/[0.03] border border-white/[0.06]">LB Hash</span>
          <ArrowRight className="w-3 h-3 text-zinc-600" />
          <span className="px-2 py-1 rounded bg-white/[0.03] border border-white/[0.06] text-white">
            {flow.worker}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 rounded-lg bg-black/50 border border-white/[0.05]">
            <span className="text-[10px] text-zinc-500 block">TLS SNI / PARSE</span>
            <span className="text-zinc-200">{flow.sni}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-black/50 border border-white/[0.05]">
            <span className="text-[10px] text-zinc-500 block">POLICY ACTION</span>
            <span className={flow.verdict === "DROP" ? "text-[#E50914] font-bold" : "text-emerald-400 font-bold"}>
              {flow.verdict}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px] text-zinc-500">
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
    <div className="rounded-xl bg-[#060608] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between min-h-[290px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.07]">
        <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
          Offline-First Reducer Log
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setOffline(false)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
              !offline
                ? "bg-[#E50914] text-white"
                : "bg-white/[0.04] text-zinc-400 hover:text-white"
            }`}
          >
            <Wifi className="w-3 h-3" />
            <span>Online</span>
          </button>
          <button
            type="button"
            onClick={() => setOffline(true)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer ${
              offline
                ? "bg-[#E50914] text-white"
                : "bg-white/[0.04] text-zinc-400 hover:text-white"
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
            className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.025] border border-white/[0.06]"
          >
            <div>
              <span className="text-white font-semibold block">{act.type}</span>
              <span className="text-[10px] text-zinc-400">{act.payload}</span>
            </div>
            <span
              className={`px-2 py-0.5 rounded text-[10px] ${
                offline
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              }`}
            >
              {act.state}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-3 mt-3 border-t border-white/[0.07] flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>STORE: INDEXEDDB + USEREDUCER</span>
        <span className={offline ? "text-amber-400" : "text-emerald-400"}>
          {offline ? "LOCAL OPTIMISTIC MODE" : "MULTI-TAB WS SYNCED"}
        </span>
      </div>
    </div>
  );
};

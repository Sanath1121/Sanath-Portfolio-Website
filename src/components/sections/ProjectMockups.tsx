"use client";

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Container,
  Database,
  Globe,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

interface ProjectMockupProps {
  project: CaseStudy;
}

export function ProjectMockup({ project }: ProjectMockupProps) {
  if (project.previewImage) {
    return (
      <div className="overflow-hidden rounded-lg border border-[#222222] bg-[#0D0D0D]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          className="h-auto w-full object-cover"
        />
      </div>
    );
  }

  switch (project.mockupId) {
    case "tri-agent":
      return <TriAgentMockup />;
    case "bloodbridge":
      return <BloodBridgeMockup />;
    case "marketpulsex":
      return <MarketPulseXMockup />;
  }
}

function TriAgentMockup() {
  const stages = [
    {
      step: "AGENT 01",
      name: "Structure & Logic Evaluator",
      engine: "Vertex AI · Gemini Pro",
      status: "Passed",
    },
    {
      step: "AGENT 02",
      name: "Regex Citation Auditor",
      engine: "Deterministic JS Engine",
      status: "42 / 42 Matched",
    },
    {
      step: "AGENT 03",
      name: "Quality & Recency Gate",
      engine: "Vertex AI · Gemini Flash",
      status: "Low FP Verified",
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5">
      {/* Pipeline header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#222222] bg-[#0D0D0D] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[11px] text-foreground">
            tri-agent-flow-v2.n8n
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          RETRY GUARD ACTIVE
        </span>
      </div>

      {/* 3-stage orchestration pipeline */}
      <div className="space-y-2.5">
        {stages.map((stage, idx) => (
          <div key={stage.step} className="relative">
            <div className="flex flex-col justify-between gap-2 rounded-lg border border-[#242424] bg-[#101010] p-3.5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-accent">
                    {stage.step}
                  </span>
                  <span className="text-[#333333]">·</span>
                  <span className="font-mono text-[10px] text-dim">
                    {stage.engine}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {stage.name}
                </p>
              </div>
              <div className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#262626] bg-[#161616] px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                <CheckCircle2 className="h-3 w-3 text-accent" />
                {stage.status}
              </div>
            </div>
            {idx < stages.length - 1 ? (
              <div
                aria-hidden="true"
                className="ml-6 flex h-3 items-center border-l border-dashed border-[#10B981]/40"
              />
            ) : null}
          </div>
        ))}
      </div>

      {/* Telemetry & Infra Footer */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-lg border border-[#222222] bg-[#0D0D0D] p-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-dim">
            <Database className="h-3 w-3 text-accent" />
            TELEMETRY
          </div>
          <p className="mt-1.5 font-mono text-xs text-foreground">
            PostgreSQL Logs
          </p>
          <p className="mt-0.5 text-[11px] text-dim">Runs & latency synced</p>
        </div>

        <div className="rounded-lg border border-[#222222] bg-[#0D0D0D] p-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-dim">
            <ShieldCheck className="h-3 w-3 text-accent" />
            PROMPT TUNING
          </div>
          <p className="mt-1.5 font-mono text-xs text-foreground">
            Negative Rules
          </p>
          <p className="mt-0.5 text-[11px] text-dim">False positives reduced</p>
        </div>

        <div className="rounded-lg border border-[#222222] bg-[#0D0D0D] p-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-dim">
            <Container className="h-3 w-3 text-accent" />
            DEPLOYMENT
          </div>
          <p className="mt-1.5 font-mono text-xs text-foreground">
            Docker Compose
          </p>
          <p className="mt-0.5 text-[11px] text-dim">Webhook · n8n · DB</p>
        </div>
      </div>
    </div>
  );
}

function BloodBridgeMockup() {
  const donors = [
    { name: "Donor #A14", group: "O-", dist: "1.8 km", score: "98%", state: "Cooldown Clear" },
    { name: "Donor #C07", group: "O-", dist: "3.1 km", score: "94%", state: "Cooldown Clear" },
    { name: "Donor #B29", group: "O+", dist: "4.4 km", score: "89%", state: "Notified" },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5">
      {/* SOS Broadcast Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/25 bg-[#0E1512] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[11px] text-foreground">
            SOS Broadcast · Hospital Sector 4 · O- Urgent
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-300">
          <Globe className="h-3 w-3" />
          EN / TE / HI
        </div>
      </div>

      {/* Abstract Geo-Proximity Map + Ranked Donor Queue */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="relative overflow-hidden rounded-lg border border-[#242424] bg-[#0B0B0B] p-3 sm:col-span-6">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-dim">
            <span>LEAFLET GEO-RADAR</span>
            <span className="text-accent">SOCKET.IO LIVE</span>
          </div>
          <svg
            viewBox="0 0 240 165"
            className="h-36 w-full"
            aria-label="Abstract blood donor proximity radar"
          >
            {/* Subtle grid lines */}
            <g stroke="#1C1C1C" strokeWidth="1">
              <line x1="0" y1="40" x2="240" y2="40" />
              <line x1="0" y1="82" x2="240" y2="82" />
              <line x1="0" y1="124" x2="240" y2="124" />
              <line x1="60" y1="0" x2="60" y2="165" />
              <line x1="120" y1="0" x2="120" y2="165" />
              <line x1="180" y1="0" x2="180" y2="165" />
            </g>

            {/* SOS radius rings */}
            <circle
              cx="120"
              cy="82"
              r="62"
              fill="rgba(16,185,129,0.03)"
              stroke="rgba(16,185,129,0.18)"
              strokeDasharray="4 4"
            />
            <circle
              cx="120"
              cy="82"
              r="38"
              fill="rgba(16,185,129,0.06)"
              stroke="rgba(16,185,129,0.35)"
            />

            {/* Connection vectors */}
            <g stroke="rgba(16,185,129,0.45)" strokeWidth="1">
              <line x1="120" y1="82" x2="96" y2="58" />
              <line x1="120" y1="82" x2="152" y2="66" />
              <line x1="120" y1="82" x2="144" y2="118" />
            </g>

            {/* Hospital hub */}
            <circle cx="120" cy="82" r="7" fill="#10B981" />
            <circle cx="120" cy="82" r="12" fill="none" stroke="#34D399" strokeOpacity="0.45" />

            {/* Donor pins */}
            <circle cx="96" cy="58" r="4" fill="#F5F5F5" />
            <circle cx="152" cy="66" r="4" fill="#F5F5F5" />
            <circle cx="144" cy="118" r="3.5" fill="#A3A3A3" />
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-2 sm:col-span-6">
          <div className="font-mono text-[10px] uppercase tracking-wider text-dim">
            Reliability-Ranked Queue
          </div>
          {donors.map((donor) => (
            <div
              key={donor.name}
              className="flex items-center justify-between rounded-lg border border-[#222222] bg-[#101010] px-3 py-2.5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-foreground">
                    {donor.name}
                  </span>
                  <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    {donor.group}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] text-dim">
                  {donor.dist} · {donor.state}
                </p>
              </div>
              <span className="font-mono text-xs text-accent">{donor.score}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom roles & scheduler bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#222222] bg-[#0D0D0D] px-3.5 py-2.5 font-mono text-[10px] text-dim">
        <span>JWT RBAC: Donor · Patient · Hospital · Admin</span>
        <span className="text-foreground/85">Node-Cron: 90d Cooldown Active</span>
      </div>
    </div>
  );
}

function MarketPulseXMockup() {
  const alerts = [
    {
      time: "12:41:08 UTC",
      event: "Port congestion spike detected — Red Sea corridor",
      risk: "HIGH",
      impact: "0.84",
    },
    {
      time: "12:41:09 UTC",
      event: "Semiconductor fab utility outage alert validated",
      risk: "MED",
      impact: "0.61",
    },
    {
      time: "12:41:10 UTC",
      event: "Air freight tariff shift — APAC hub telemetry",
      risk: "WATCH",
      impact: "0.39",
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5">
      {/* Terminal stream header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#222222] bg-[#0D0D0D] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[11px] text-foreground">
            ws://marketpulsex/disruptions/stream
          </span>
        </div>
        <span className="rounded-full border border-emerald-500/25 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          SUB-SECOND ALERTING
        </span>
      </div>

      {/* Event Stream Feed */}
      <div className="space-y-2">
        {alerts.map((item) => (
          <div
            key={item.event}
            className="flex flex-col justify-between gap-2 rounded-lg border border-[#242424] bg-[#101010] px-3.5 py-3 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-dim">{item.time}</span>
                <ArrowRight className="h-2.5 w-2.5 text-[#404040]" />
                <span
                  className={
                    item.risk === "HIGH"
                      ? "text-amber-300"
                      : item.risk === "MED"
                        ? "text-emerald-300"
                        : "text-muted"
                  }
                >
                  {item.risk}
                </span>
              </div>
              <p className="mt-1 truncate text-sm text-foreground">
                {item.event}
              </p>
            </div>
            <div className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded border border-[#262626] bg-[#161616] px-2.5 py-1 font-mono text-[10px] text-foreground">
              <AlertTriangle className="h-3 w-3 text-accent" />
              RISK {item.impact}
            </div>
          </div>
        ))}
      </div>

      {/* Microservices & K8s status */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "DETECT SVC", value: "5+ REST APIs", sub: "FastAPI" },
          { label: "SCORING SVC", value: "Risk Model", sub: "Validation" },
          { label: "CLUSTER", value: "3 K8s Services", sub: "Dockerized" },
        ].map((box) => (
          <div
            key={box.label}
            className="rounded-lg border border-[#222222] bg-[#0D0D0D] p-2.5 sm:p-3"
          >
            <div className="font-mono text-[9px] tracking-wider text-dim sm:text-[10px]">
              {box.label}
            </div>
            <p className="mt-1 font-mono text-[11px] font-medium text-foreground sm:text-xs">
              {box.value}
            </p>
            <p className="mt-0.5 text-[10px] text-accent">{box.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

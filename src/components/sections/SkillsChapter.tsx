"use client";

import { Cpu, Layers } from "lucide-react";
import { FadeInChapter } from "@/components/motion/FadeInChapter";
import { portfolio } from "@/data/portfolio";

export function SkillsChapter() {
  const featuredGroup = portfolio.skillGroups.find((g) => g.featured);
  const standardGroups = portfolio.skillGroups.filter((g) => !g.featured);

  return (
    <section
      id="chapter-04"
      className="relative border-b border-[#1A1A1A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeInChapter className="mb-14 max-w-2xl sm:mb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            CH 04 // TECHNICAL ARSENAL
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Tools chosen for reliability, clarity, and shipping speed.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Grouped by engineering domain—no arbitrary proficiency percentages,
            just the stack I reach for when building multi-agent AI workflows,
            real-time backends, and modern web interfaces.
          </p>
        </FadeInChapter>

        {/* Featured AI & Agentic Systems Card */}
        {featuredGroup ? (
          <FadeInChapter className="mb-4">
            <div className="relative overflow-hidden rounded-xl border border-emerald-500/25 bg-[#141414] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10B981]/60 to-transparent"
              />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>{featuredGroup.subtitle}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                    {featuredGroup.title}
                  </h3>
                </div>
                <span className="rounded-full border border-emerald-500/25 bg-accent-soft px-3 py-1 font-mono text-[11px] text-emerald-300">
                  {featuredGroup.skills.length} tools
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {featuredGroup.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#283530] bg-[#0E1311] px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-[#10B981]/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeInChapter>
        ) : null}

        {/* 2x2 Matrix for Languages, Frontend, Backend/DB, Cloud/DevOps */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {standardGroups.map((group, idx) => (
            <FadeInChapter key={group.id} delay={idx * 0.04}>
              <div className="flex h-full flex-col rounded-xl border border-[#222222] bg-[#141414] p-6 transition-colors hover:border-[#303030]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {group.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-dim">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-dim">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#242424] bg-[#0E0E0E] px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors hover:border-[#3A3A3A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInChapter>
          ))}
        </div>

        {/* Compact Core CS & Data Analytics Strip */}
        <FadeInChapter delay={0.08} className="mt-4">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#202020] bg-[#101010] p-5 md:grid-cols-12 sm:p-6">
            {portfolio.foundations.map((foundation, idx) => (
              <div
                key={foundation.title}
                className={idx === 0 ? "md:col-span-8" : "md:col-span-4 md:border-l md:border-[#202020] md:pl-6"}
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                  <Layers className="h-3.5 w-3.5 text-accent/80" />
                  <span>{foundation.title}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-muted">
                  {foundation.items.map((item, itemIdx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      <span>{item}</span>
                      {itemIdx < foundation.items.length - 1 ? (
                        <span aria-hidden="true" className="text-[#2E2E2E]">
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeInChapter>
      </div>
    </section>
  );
}

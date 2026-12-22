"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { FadeInChapter } from "@/components/motion/FadeInChapter";
import { TracingBeam } from "@/components/motion/TracingBeam";
import { portfolio } from "@/data/portfolio";

export function TimelineChapter() {
  return (
    <section
      id="chapter-02"
      className="relative border-b border-[#1A1A1A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Chapter Header */}
        <FadeInChapter className="mb-16 max-w-2xl sm:mb-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            CH 02 // THE JOURNEY
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            From computer science fundamentals to production multi-agent AI.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every project and leadership role added a new layer of engineering
            discipline—moving from algorithmic foundations to real-time systems,
            mentorship, and containerized LLM orchestration.
          </p>
        </FadeInChapter>

        {/* Scroll-linked Tracing Beam Timeline */}
        <TracingBeam>
          <div className="space-y-10 sm:space-y-12">
            {portfolio.milestones.map((milestone, index) => (
              <motion.article
                key={milestone.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-xl border border-[#222222] bg-[#141414]/90 p-6 transition-colors hover:border-[#303030] sm:p-8"
              >
                {/* Node dot connected visually to the Tracing Beam rail */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[31px] flex h-3 w-3 items-center justify-center rounded-full border border-[#10B981]/50 bg-[#0A0A0A] sm:-left-[41px] md:-left-[45px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-dim">0{index + 1}</span>
                    <span className="text-[#333333]">/</span>
                    <span className="text-accent">{milestone.period}</span>
                  </div>

                  {milestone.badge ? (
                    <span className="rounded-full border border-emerald-500/25 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      {milestone.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                  {milestone.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {milestone.organization}
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
                  {milestone.narrative}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#202020] pt-4">
                  {milestone.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {milestone.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#242424] bg-[#0E0E0E] px-2 py-0.5 font-mono text-[11px] text-dim"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </TracingBeam>

        {/* Achievements & Certifications Strip */}
        <FadeInChapter className="mt-16 border-t border-[#1E1E1E] pt-12 sm:mt-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
            ACHIEVEMENTS &amp; CERTIFICATIONS
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {portfolio.achievements.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#222222] bg-[#121212] p-4 transition-colors hover:border-[#303030]"
              >
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-xs leading-relaxed text-foreground/90 sm:text-[13px]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </FadeInChapter>
      </div>
    </section>
  );
}

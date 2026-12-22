"use client";

import { ArrowDown, FileText, MapPin, Terminal } from "lucide-react";
import { FadeInChapter } from "@/components/motion/FadeInChapter";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { portfolio } from "@/data/portfolio";

export function HeroChapter() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="chapter-01"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between border-b border-[#1A1A1A]"
    >
      {/* Pure-CSS minimalist editorial background */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="bg-hero-glow pointer-events-none absolute inset-0"
      />

      {/* Spacer for balanced vertical framing */}
      <div className="h-6 sm:h-10" />

      {/* Center hero narrative */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <FadeInChapter immediate yOffset={12} delay={0}>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
              CH 01 // THE HOOK
            </span>
            <span className="hidden h-3 w-px bg-[#2A2A2A] sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-accent-soft px-3 py-1 font-mono text-[11px] text-emerald-300">
              <span
                aria-hidden="true"
                className="animate-soft-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]"
              />
              {portfolio.profile.availability}
            </span>
          </div>
        </FadeInChapter>

        <FadeInChapter immediate yOffset={14} delay={0.04}>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
            {portfolio.profile.name}
          </h1>
        </FadeInChapter>

        <FadeInChapter immediate yOffset={14} delay={0.08}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl sm:leading-[1.6]">
            {portfolio.profile.headline}
          </p>
        </FadeInChapter>

        <FadeInChapter immediate yOffset={12} delay={0.12}>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-dim">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent/80" />
              {portfolio.profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-accent/80" />
              {portfolio.profile.subheadline}
            </span>
          </div>
        </FadeInChapter>

        <FadeInChapter immediate yOffset={12} delay={0.16}>
          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("#chapter-02")}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-3 text-sm font-medium text-[#05140E] transition-colors hover:bg-[#34D399] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
            >
              <span>Explore My Story</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <a
              href={portfolio.profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2A2A2A] bg-[#141414] px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-[#404040] hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>Resume (PDF)</span>
            </a>
          </div>
        </FadeInChapter>
      </div>

      {/* Subtle bottom scroll cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pb-8 sm:px-8">
        <button
          type="button"
          onClick={() => scrollTo("#chapter-02")}
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-dim transition-colors hover:text-foreground"
        >
          <span className="flex h-6 w-px items-end bg-gradient-to-b from-transparent via-[#10B981]/60 to-[#10B981]" />
          <span>Scroll to read chapter 02</span>
        </button>

        <div className="hidden items-center gap-4 font-mono text-[11px] text-dim sm:flex">
          <a
            href={portfolio.profile.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <span className="text-[#2E2E2E]">/</span>
          <a
            href={portfolio.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

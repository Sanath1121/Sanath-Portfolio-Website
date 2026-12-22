"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Lock,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { FadeInChapter } from "@/components/motion/FadeInChapter";
import { ProjectMockup } from "@/components/sections/ProjectMockups";
import { portfolio, type CaseStudy } from "@/data/portfolio";

interface CaseStudyBlockProps {
  project: CaseStudy;
  index: number;
  isActive: boolean;
  onActivate: (index: number) => void;
}

function CaseStudyBlock({
  project,
  index,
  isActive,
  onActivate,
}: CaseStudyBlockProps) {
  const blockRef = useRef<HTMLElement | null>(null);
  const inView = useInView(blockRef, {
    margin: "-42% 0px -42% 0px",
  });

  useEffect(() => {
    if (inView) {
      onActivate(index);
    }
  }, [inView, index, onActivate]);

  return (
    <article
      ref={blockRef}
      onClick={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      tabIndex={0}
      className={`group relative cursor-pointer border-l-2 py-8 pl-6 outline-none transition-opacity duration-300 focus-visible:ring-1 focus-visible:ring-accent/50 lg:flex lg:min-h-[64vh] lg:flex-col lg:justify-center lg:py-12 ${
        isActive
          ? "border-[#10B981] lg:opacity-100"
          : "border-[#222222] lg:opacity-45 lg:hover:opacity-80"
      }`}
    >
      {/* Meta Header */}
      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className={isActive ? "text-accent" : "text-dim"}>
          {project.index} / 0{portfolio.caseStudies.length}
        </span>
        <span className="text-[#333333]">·</span>
        <span className="text-muted">{project.category}</span>
        <span className="text-[#333333]">·</span>
        <span className="text-dim">{project.period}</span>
      </div>

      {/* Title & Tagline */}
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-emerald-300/90 sm:text-[15px]">
        {project.tagline}
      </p>

      {/* Problem */}
      <div className="mt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          Problem
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {project.problem}
        </p>
      </div>

      {/* Architecture Highlights */}
      <div className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
          Architecture Highlights
        </p>
        <ul className="mt-2 space-y-2">
          {project.architecture.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Impact Callout */}
      <div className="mt-5 rounded-lg border border-[#222222] bg-[#141414] p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          Measurable Impact
        </p>
        <ul className="mt-2 space-y-1.5">
          {project.impact.map((item) => (
            <li key={item} className="text-xs leading-relaxed text-muted sm:text-[13px]">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Inline Mockup for Mobile/Tablet (< lg) */}
      <div className="mt-6 overflow-hidden rounded-xl border border-[#262626] bg-[#141414] lg:hidden">
        <div className="flex items-center justify-between border-b border-[#222222] bg-[#101010] px-3.5 py-2 font-mono text-[10px] text-dim">
          <span className="truncate">{project.id}.sys</span>
          <span className="text-accent">PREVIEW</span>
        </div>
        <ProjectMockup project={project} />
      </div>

      {/* Tech Stack Tags */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-[#242424] bg-[#0F0F0F] px-2 py-0.5 font-mono text-[11px] text-dim"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Action Links */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-2 text-xs font-medium text-[#05140E] transition-colors hover:bg-[#34D399]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </a>
        ) : null}

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2A2A2A] bg-[#141414] px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
          </a>
        ) : project.githubNote ? (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#222222] bg-[#101010] px-3 py-2 font-mono text-[11px] text-dim">
            <Lock className="h-3 w-3 text-accent/80" />
            {project.githubNote}
          </span>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectsChapter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject =
    portfolio.caseStudies[activeIndex] ?? portfolio.caseStudies[0];

  return (
    <section
      id="chapter-03"
      className="relative border-b border-[#1A1A1A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Chapter Header */}
        <FadeInChapter className="mb-14 max-w-2xl sm:mb-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            CH 03 // FEATURED CASE STUDIES
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Engineering systems built to solve concrete bottlenecks.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Scroll through each case study on the left to inspect its
            architecture, constraints, and system preview pinned on the right.
          </p>
        </FadeInChapter>

        {/* Desktop Sticky Scroll Reveal Layout */}
        <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative Column */}
          <div className="space-y-6 lg:col-span-5 lg:space-y-4">
            {portfolio.caseStudies.map((project, index) => (
              <CaseStudyBlock
                key={project.id}
                project={project}
                index={index}
                isActive={activeIndex === index}
                onActivate={setActiveIndex}
              />
            ))}
          </div>

          {/* Right Pinned Preview Column (Desktop lg+) */}
          <div className="hidden lg:col-span-7 lg:sticky lg:top-24 lg:block">
            <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              {/* Editorial window chrome */}
              <div className="flex items-center justify-between border-b border-[#222222] bg-[#0F0F0F] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2A2A2A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2A2A2A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
                  </div>
                  <span className="font-mono text-[11px] text-muted">
                    ~/case-studies/{activeProject.id}
                  </span>
                </div>

                {/* Clickable project switcher tabs */}
                <div
                  role="tablist"
                  aria-label="Select flagship project preview"
                  className="flex items-center gap-1 rounded-md border border-[#242424] bg-[#141414] p-0.5"
                >
                  {portfolio.caseStudies.map((study, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={study.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveIndex(idx)}
                        className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                          selected
                            ? "bg-accent-soft text-accent"
                            : "text-dim hover:text-foreground"
                        }`}
                      >
                        {study.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Mockup Stage */}
              <div className="min-h-[410px] bg-[#111111]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProjectMockup project={activeProject} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Pinned frame footer */}
              <div className="flex items-center justify-between border-t border-[#222222] bg-[#0F0F0F] px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    {activeProject.title}
                  </p>
                  <p className="truncate font-mono text-[10px] text-dim">
                    {activeProject.category} · {activeProject.period}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-[#10B981] px-2.5 py-1 font-mono text-[10px] font-medium text-[#05140E] transition-colors hover:bg-[#34D399]"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                  {activeProject.githubUrl ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-[#2A2A2A] bg-[#141414] px-2.5 py-1 font-mono text-[10px] text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>Source</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] text-dim">
                      Private Institutional Build
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Compact Grid: Additional Builds & Hackathon Wins */}
        <div className="mt-20 border-t border-[#1E1E1E] pt-16 sm:mt-24">
          <FadeInChapter className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
                MORE WORK &amp; HACKATHONS
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                Additional builds &amp; hackathon wins
              </h3>
            </div>
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <span>View all on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </FadeInChapter>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {portfolio.experiments.map((item, idx) => (
              <FadeInChapter key={item.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#242424] bg-[#141414] p-6 transition-colors hover:border-[#343434]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <FolderGit2 className="h-4 w-4 text-accent" />
                      <span className="rounded-full border border-emerald-500/25 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        {item.status}
                      </span>
                    </div>
                    <h4 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-dim">
                      {item.category}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                    {item.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-1.5">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#202020] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#242424] bg-[#0E0E0E] px-2 py-0.5 font-mono text-[10px] text-dim"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {item.githubUrl ? (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${item.title} on GitHub`}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-dim transition-colors hover:text-accent"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </FadeInChapter>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

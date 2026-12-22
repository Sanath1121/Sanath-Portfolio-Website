"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { portfolio } from "@/data/portfolio";

export function TopNavProgress() {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>(portfolio.chapters[0].id);

  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = portfolio.chapters.map((chapter) => chapter.id);
    let rafId: number | null = null;

    const updateActiveChapter = () => {
      rafId = null;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 48) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      const focalLine = window.innerHeight * 0.34;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalLine) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActiveChapter);
      }
    };

    updateActiveChapter();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeChapter =
    portfolio.chapters.find((c) => c.id === activeId) ?? portfolio.chapters[0];

  return (
    <header className="sticky top-0 z-50 h-14 w-full border-b border-[#1E1E1E] bg-[#0A0A0A]/80 backdrop-blur-md">
      {/* 2px GPU-composited emerald scroll progress rail */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#10B981]"
        style={{ scaleX: smoothScaleX }}
      />

      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left brand / return-to-top */}
        <a
          href="#chapter-01"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#chapter-01");
          }}
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground transition-colors hover:text-accent"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-xs sm:text-[13px]">
            {portfolio.profile.monogram}
          </span>
        </a>

        {/* Center live chapter indicator */}
        <div
          aria-live="polite"
          className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex"
        >
          <span className="text-accent">CH {activeChapter.number}</span>
          <span className="text-[#404040]">/ 05</span>
          <span className="text-[#404040]">·</span>
          <span className="text-foreground/90">{activeChapter.title}</span>
        </div>

        {/* Right chapter pills + Resume link */}
        <nav aria-label="Chapters" className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden items-center gap-1 rounded-full border border-[#242424] bg-[#141414]/80 p-0.5 md:flex">
            {portfolio.chapters.map((chapter) => {
              const isActive = chapter.id === activeChapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveId(chapter.id);
                    scrollTo(`#${chapter.id}`);
                  }}
                  title={`Chapter ${chapter.number}: ${chapter.title}`}
                  className={`rounded-full px-2 py-1 font-mono text-[10px] tracking-wider transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-dim hover:text-foreground"
                  }`}
                >
                  {chapter.number}
                </a>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-muted sm:hidden">
            CH {activeChapter.number}/05
          </span>

          <a
            href={portfolio.profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-[#262626] bg-[#141414] px-2.5 py-1.5 font-mono text-[11px] text-foreground transition-colors hover:border-accent/60 hover:text-accent"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}

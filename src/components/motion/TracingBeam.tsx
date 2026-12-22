"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface TracingBeamProps {
  children: ReactNode;
  className?: string;
}

export function TracingBeam({ children, className }: TracingBeamProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [trackHeight, setTrackHeight] = useState(0);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;

    const updateHeight = () => {
      setTrackHeight(node.getBoundingClientRect().height);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    mass: 0.35,
    restDelta: 0.001,
  });

  const headY = useTransform(
    smoothProgress,
    [0, 1],
    [0, Math.max(0, trackHeight - 16)]
  );

  const headOpacity = useTransform(
    smoothProgress,
    [0, 0.04, 0.96, 1],
    [0.45, 1, 1, 0.65]
  );

  return (
    <div ref={containerRef} className={`relative ${className ?? ""}`}>
      {/* Vertical track rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-3 sm:left-5 md:left-6 w-px"
      >
        {/* Base muted hairline */}
        <div className="h-full w-full bg-[#242424]" />

        {/* GPU-composited Emerald Tracing Beam */}
        <motion.div
          className="absolute inset-0 origin-top w-[2px] -left-[0.5px] rounded-full bg-gradient-to-b from-emerald-500/40 via-[#10B981] to-[#34D399]"
          style={{ scaleY: smoothProgress }}
        />

        {/* Leading glowing bead riding along the beam via GPU transform */}
        <motion.div
          className="absolute top-0 -left-[5px] flex h-[11px] w-[11px] items-center justify-center rounded-full border border-[#10B981]/80 bg-[#0A0A0A] shadow-[0_0_12px_rgba(16,185,129,0.55)]"
          style={{ y: headY, opacity: headOpacity }}
        >
          <span className="h-[5px] w-[5px] rounded-full bg-[#34D399]" />
        </motion.div>
      </div>

      {/* Milestone content offset cleanly from beam */}
      <div ref={contentRef} className="pl-10 sm:pl-14 md:pl-16">
        {children}
      </div>
    </div>
  );
}

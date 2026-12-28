"use client";

import { useEffect, useRef, useState } from "react";

interface ProgressBarProps {
  progress: number;
  className?: string;
  children?: React.ReactNode;
  delay?: number;
}

export function ProgressBar({ progress, className = "", children, delay = 0 }: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [rtl, setRtl] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // In RTL the bar grows from the right and its label sits on the right, so
    // the clip must remove the left side; clipping the right hid every label.
    setRtl(getComputedStyle(el).direction === "rtl");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(progress), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [progress, delay]);

  // Only the colour fill is clipped. The label sits in its own layer on top, so
  // a short bar never cuts the stage text. The observer watches the unclipped
  // wrapper: Chrome applies an element's own clip-path when computing
  // intersection, so a fully clipped target would never report as visible.
  return (
    <div ref={ref} className="relative min-h-8 w-full">
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${className}`}
        style={{
          // Reveal by clipping a full-width element instead of animating
          // `width`, so no layout runs per frame.
          clipPath: rtl
            ? `inset(0 0 0 ${100 - width}% round 16px)`
            : `inset(0 ${100 - width}% 0 0 round 16px)`,
          transition: "clip-path 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
      <div className="relative flex min-h-8 items-center px-3 py-1">{children}</div>
    </div>
  );
}

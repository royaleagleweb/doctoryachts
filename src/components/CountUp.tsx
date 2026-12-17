"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: number;
  decimals?: number;
  className?: string;
};

/** Counts from zero when scrolled into view. The SSR text is the real final value. */
export function CountUp({ value, decimals = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }

    let raf = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const dur = 700;
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        const eased = 1 - (1 - t) ** 3;
        setN(value * eased);
        if (t < 1) raf = requestAnimationFrame(step);
        else setN(value);
      };
      setN(0);
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  const text = decimals > 0 ? n.toFixed(decimals) : String(Math.round(n));
  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

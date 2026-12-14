"use client";
import { useEffect, useRef, useState } from "react";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 0 → 1 progress through a tall section while its sticky child is pinned. */
export function progress(el) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const len = r.height - window.innerHeight;
  return len <= 0 ? 0 : clamp(-r.top / len);
}

/** True once the element has scrolled into view (fires once). */
export function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

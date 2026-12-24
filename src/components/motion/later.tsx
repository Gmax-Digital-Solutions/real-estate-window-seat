"use client";

import { useEffect, useRef } from "react";

/**
 * Photos further down wait with a clean face. The marker comes out once, when you get there.
 * Without JavaScript, or for people who ask for less motion, the writing is simply already there.
 */
export function Later(props: React.ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.8) return;
    el.dataset.wait = "";
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        delete el.dataset.wait;
        watch.disconnect();
      },
      { threshold: 0.4 },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      delete el.dataset.wait;
    };
  }, []);
  return <div {...props} ref={ref} />;
}

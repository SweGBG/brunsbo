"use client";
import { useEffect, useRef, useState } from "react";

/** Blir true första gången elementet syns. */
export function useSeen<T extends HTMLElement>(margin = "0px 0px -14% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

/** Kör fn högst en gång per bildruta när sidan skrollas eller ändrar storlek. */
export function useScroll(fn: () => void) {
  const f = useRef(fn);
  useEffect(() => { f.current = fn; });
  useEffect(() => {
    let id = 0;
    const on = () => { id ||= requestAnimationFrame(() => { id = 0; f.current(); }); };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(id); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
}
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

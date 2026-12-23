"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Txt } from "@/lib/site";

const Ctx = createContext<{ en: boolean; toggle: () => void; t: (x: Txt) => string }>({ en: false, toggle() {}, t: (x) => x[0] });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [en, setEn] = useState(false);
  useEffect(() => { try { if (localStorage.getItem("lang") === "en") setEn(true); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = en ? "en" : "sv"; }, [en]);
  const toggle = useCallback(() => setEn((v) => { try { localStorage.setItem("lang", v ? "sv" : "en"); } catch {} return !v; }), []);
  const t = useCallback((x: Txt) => x[en ? 1 : 0], [en]);
  return <Ctx.Provider value={{ en, toggle, t }}>{children}</Ctx.Provider>;
}

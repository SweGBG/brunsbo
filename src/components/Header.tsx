"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useScroll } from "@/lib/hooks";
import { NAV, TEL, WEBOOK, addDays, roomUrl, today } from "@/lib/site";
import { useLang } from "./Lang";

function useRoomLink() {
  const { en } = useLang();
  const [href, set] = useState("https://direct-book.com/properties/BrunsboDirect");
  useEffect(() => { const d = addDays(today(), 1); set(roomUrl(d, addDays(d, 1), 2, en)); }, [en]);
  return href;
}

export function Header() {
  const { en, t, toggle } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const room = useRoomLink();
  useScroll(() => setSolid(scrollY > innerHeight * 0.45));
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  return (
    <header className={`hd ${solid ? "solid" : ""} ${open ? "open" : ""}`}>
      <a className="brand" href="#top" aria-label={t(["Brunsbo Gästgifveri, till toppen", "Brunsbo Gästgifveri, back to top"])}>
        <Image src="/img/logo.webp" unoptimized alt="" width={62} height={62} priority />
      </a>
      <nav id="nav" aria-label={t(["Huvudmeny", "Main menu"])}>
        {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{t(n.label)}</a>)}
      </nav>
      <button className="lang" onClick={toggle} aria-label={en ? "Byt till svenska" : "Switch to English"}>{en ? "SV" : "EN"}</button>
      <a className="btn" href={room}>{t(["Boka rum", "Book a room"])}</a>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? t(["Stäng", "Close"]) : t(["Meny", "Menu"])}</button>
    </header>
  );
}

export function MobileBar() {
  const { t } = useLang();
  const room = useRoomLink();
  return (
    <div className="bar">
      <a href={room}>{t(["Boka rum", "Book a room"])}</a>
      <a href={`${WEBOOK}/bookservice/2/se`}>{t(["Boka bord", "Book a table"])}</a>
      <a href={TEL}>{t(["Ring", "Call"])}</a>
    </div>
  );
}

"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { calm, useScroll } from "@/lib/hooks";
import { addDays, roomUrl, today, type Txt } from "@/lib/site";
import { useLang } from "./Lang";
import { Title } from "./Title";

/** Pytteliten suddig version av herobilden som syns tills den riktiga har laddats. */
const BLUR = "data:image/webp;base64,UklGRhwBAABXRUJQVlA4IBABAAAwBgCdASogABIAPtFUo0uoJKMhsAgBABoJYgC/WHAqWLeGd11D4grvEFccw8vGZU+hyThOAYvywQUgAPak2yMckzEHT9nJ3G4t1KLriTyR6gaAO86Rk29f9d523sCIIILOVNnJWtA6HKxEiLWuF/NhMH7XGVbCqvuQTpnozNdZOCuJAUhCaNK1uHeOGIjwvkiax+I1PJ+0ENh1yPnae/b2WBa3uosSOpv15yRlnLESs6+H8lq0AiojUo3crzujGtGnnZ31FkgOIg5JOW9iWLkW6F1z9v8lrfufLRAQO40HTplbCQtljmhJthIWxMD8bFm6ehYMW/OiL873kDmBSDAjZXq5YEzFFOH7AhYMzq4AAA==";

/** Vad som är öppet just nu, i svensk tid. */
function status(): { on: boolean; text: Txt } {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Stockholm", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const m = +p.hour * 60 + +p.minute;
  if (+p.month === 12 && +p.day === 31) return { on: false, text: ["Restaurangen har stängt på nyårsafton", "The restaurant is closed on New Year’s Eve"] };
  if (m < 420) return { on: false, text: ["Frukosten öppnar 07.00", "Breakfast opens at 07.00"] };
  if (m < 600) return { on: true, text: ["Frukosten är framme till 10.00", "Breakfast is served until 10.00"] };
  if (m < 720) return { on: false, text: ["Restaurangen öppnar för lunch 12.00", "The restaurant opens for lunch at 12.00"] };
  if (m < 900) return { on: true, text: ["Lunch serveras till 15.00", "Lunch is served until 15.00"] };
  if (m < 1020) return { on: false, text: ["Restaurangen öppnar för middag 17.00", "The restaurant opens for dinner at 17.00"] };
  if (m < 1200) return { on: true, text: ["Restaurangen är öppen till 20.00", "The restaurant is open until 20.00"] };
  return { on: false, text: ["Restaurangen har stängt för kvällen", "The restaurant has closed for the evening"] };
}

export function Hero() {
  const { en, t } = useLang();
  const pic = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState<ReturnType<typeof status> | null>(null);
  const [min, setMin] = useState("");
  const [ci, setCi] = useState("");
  const [co, setCo] = useState("");
  const [ad, setAd] = useState(2);

  useEffect(() => {
    const d = today();
    setMin(d); setCi(addDays(d, 1)); setCo(addDays(d, 2)); setNow(status());
    const id = setInterval(() => setNow(status()), 60_000);
    return () => clearInterval(id);
  }, []);
  useScroll(() => { if (!calm()) pic.current?.style.setProperty("--z", Math.min(1, scrollY / (innerHeight * 1.1)).toFixed(3)); });

  const pickIn = (v: string) => { setCi(v); if (v && co <= v) setCo(addDays(v, 1)); };
  const submit = (e: FormEvent) => { e.preventDefault(); window.open(roomUrl(ci, co, ad, en), "_blank", "noopener"); };

  const alt = t(["Biskopsgården Brunsbo från luften, med herrgård, park, damm och växthus", "Brunsbo bishop’s manor from the air, with park, pond and greenhouses"]);

  return (
    <div className="hero" id="top">
      <div className="stage">
        <div className="pic" ref={pic} style={{ backgroundImage: `url(${BLUR})` }}>
          <picture>
            <source media="(max-width:820px)" srcSet="/img/hero-mobil-900.webp 900w, /img/hero-mobil.webp 1444w" sizes="150vw" />
            <img src="/img/hero-1920.webp" srcSet="/img/hero-1920.webp 1920w, /img/hero-2560.webp 2560w, /img/hero-3840.webp 3840w" sizes="100vw" alt={alt} fetchPriority="high" />
          </picture>
          <i /><i />
        </div>
        <div className="shade" />
        <div className="hin">
          <Title as="h1" text={["Bo på en 700\u00a0år gammal biskopsgård", "Stay at a 700-year-old bishop’s manor"]} />
          <div className="rise">
            <p className="lead">{t(["Hotell, restaurang och orangerier strax utanför Skara, mellan Vänern och Vättern.", "Hotel, restaurant and orangeries just outside Skara, between lakes Vänern and Vättern."])}</p>
            <p className={`now ${now?.on ? "on" : ""}`}>{now && <><b />{t(now.text)}</>}</p>
            <form className="book" onSubmit={submit}>
              <label>{t(["Incheckning", "Check-in"])}<input type="date" required min={min} value={ci} onChange={(e) => pickIn(e.target.value)} /></label>
              <label>{t(["Utcheckning", "Check-out"])}<input type="date" required min={ci ? addDays(ci, 1) : min} value={co} onChange={(e) => setCo(e.target.value)} /></label>
              <label>{t(["Vuxna", "Adults"])}<select value={ad} onChange={(e) => setAd(+e.target.value)}>{[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}</select></label>
              <button className="btn">{t(["Hitta rum", "Find a room"])}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

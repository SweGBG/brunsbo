"use client";
import { useRef, useState, type CSSProperties } from "react";
import { useScroll } from "@/lib/hooks";
import { STOPS } from "@/lib/site";
import { useLang } from "./Lang";
import { Photo } from "./Photo";
import { Title } from "./Title";

const FIRST = STOPS[0].min, LAST = STOPS[STOPS.length - 1].min;

/** Ett dygn på gården: klockan, solen och himlens färg följer skrollen. */
export function Day() {
  const { t } = useLang();
  const list = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(0);
  const [min, setMin] = useState(FIRST);

  useScroll(() => {
    const c = [...(list.current?.children ?? [])].map((e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2 - innerHeight / 2; });
    if (!c.length) return;
    let i = c.findIndex((v) => v > 0);
    let m: number;
    if (i === 0) m = FIRST;
    else if (i < 0) m = LAST;
    else {
      const a = c[i - 1], k = Math.min(1, Math.max(0, (-a / (c[i] - a) - 0.2) / 0.6));
      m = STOPS[i - 1].min + (STOPS[i].min - STOPS[i - 1].min) * k;
    }
    setMin(Math.round(m / 5) * 5);
    i = c.reduce((n, v, j) => (Math.abs(v) < Math.abs(c[n]) ? j : n), 0);
    setAct(i);
  });

  const s = STOPS[act];
  const p = (min - FIRST) / (LAST - FIRST);
  const clock = `${String(Math.floor(min / 60)).padStart(2, "0")}.${String(min % 60).padStart(2, "0")}`;
  return (
    <section id="dygn" className={s.dark ? "dark" : ""} style={{ "--sky": s.sky } as CSSProperties}><div className="inn">
      <Title text={["Ett dygn på Brunsbo", "A day and a night at Brunsbo"]} />
      <div className="day">
        <div className="clock">
          <svg className="arc" viewBox="0 0 300 124" aria-hidden="true">
            <path d="M14 112 Q150 -70 286 112" /><path d="M0 112H300" />
            <circle className="sun" r="11" cx={14 + 272 * p} cy={112 - 364 * p * (1 - p)} />
            <path className="moon" d="M158 12a22 22 0 1 0 14 34a18 18 0 0 1-14-34z" />
          </svg>
          <div className="digits" aria-hidden="true">
            {[...clock].map((d, i) => d === "." ? <span key={i} className="dot">.</span> : (
              <span key={i}><span style={{ transform: `translateY(${-10 * +d}%)` }}>{"0123456789".split("").map((n) => <b key={n}>{n}</b>)}</span></span>
            ))}
          </div>
          <ul className="stopn">{STOPS.map((x, i) => <li key={x.min}><a href={`#kl-${x.min / 60}`} className={i === act ? "on" : ""}>{t(x.nav)}</a></li>)}</ul>
        </div>
        <div ref={list}>
          {STOPS.map((x, i) => (
            <article key={x.min} id={`kl-${x.min / 60}`} className={`stop ${i % 2 ? "nar" : ""}`}>
              <Photo name={x.img} alt={t(x.alt)} sizes="(max-width:820px) 100vw, 58vw" still={x.img === "bastu"}>
                {x.img === "bastu" && <span className="smoke" aria-hidden="true"><i /><i /><i /><i /></span>}
              </Photo>
              <Title as="h3" text={x.title} />
              <p>{t(x.text)}</p>
              <p className="f">{t(x.facts)}</p>
              {x.links && <div>{x.links.map((l) => <a key={l.href} className="lnk" href={l.href}>{t(l.label)}</a>)}</div>}
            </article>
          ))}
        </div>
      </div>
    </div></section>
  );
}

"use client";
import Image from "next/image";
import { useState } from "react";
import { ROOMS, WEBOOK } from "@/lib/site";
import { useLang } from "./Lang";
import { Title } from "./Title";

export function Rooms() {
  const { en, t } = useLang();
  const [{ cur, prev }, set] = useState({ cur: 0, prev: -1 });
  const pick = (i: number) => i !== cur && set({ cur: i, prev: cur });
  const layer = (k: "img" | "img2", sizes: string) => ROOMS.map((r, i) => (
    <div key={r.id} className={`ly ${i === cur ? "on" : i === prev ? "was" : ""}`} aria-hidden={i !== cur}>
      <Image src={`/img/${r[k]}.webp`} alt={i === cur ? t(r.name) : ""} fill sizes={sizes} quality={82} />
    </div>
  ));
  return (
    <section id="rum"><div className="inn">
      <Title text={["Sjuttio sovplatser och rum med egen karaktär", "Seventy beds, in rooms with their own character"]} />
      <div className="rooms">
        <div className="rv"><div className="r1">{layer("img", "(max-width:820px) 100vw, 50vw")}</div><div className="r2">{layer("img2", "(max-width:820px) 40vw, 20vw")}</div></div>
        <ul className="rl">
          {ROOMS.map((r, i) => (
            <li key={r.id} className={i === cur ? "on" : ""}>
              <button aria-expanded={i === cur} aria-controls={`r${r.id}`} onClick={() => pick(i)}>{t(r.name)}<small>{t(r.size)}</small></button>
              <div className="rd" id={`r${r.id}`}><div>
                <p>{t(r.text)}</p>
                <a className="lnk" href={`${WEBOOK}/roomcategory/${r.id}/${en ? "en" : "se"}`}>{t(["Se rummet och boka", "See the room and book"])}</a>
              </div></div>
            </li>
          ))}
        </ul>
      </div>
    </div></section>
  );
}

"use client";
import Image from "next/image";
import { useState } from "react";
import { PHONE, VENUES, WEBOOK } from "@/lib/site";
import { useLang } from "./Lang";
import { Photo } from "./Photo";
import { Title } from "./Title";

export function Party() {
  const { en, t } = useLang();
  const [n, setN] = useState(40);
  const fits = VENUES.filter((v) => n >= v.min && n <= v.max).map((v) => t(v.name));
  const msg = n < 12 ? t(["Ett mindre sällskap sitter fint i restaurangen. Ring oss om ni vill ha valvet.", "A smaller party fits nicely in the restaurant. Call us if you would like the vault."])
    : n > 90 ? t([`Ring oss på ${PHONE}, så ser vi vad som går att lösa.`, `Call us on ${PHONE} and we will see what we can arrange.`])
    : `${t(["Vi föreslår", "We suggest"])} ${fits.join(t([" eller ", " or "]))}.`;
  return (
    <section className="fest" id="fest">
      <div className="win"><Image src="/img/fest.webp" alt={t(["Bröllopsgäster minglar mellan växthusen i ekobyn", "Wedding guests mingling among the greenhouses"])} fill sizes="100vw" quality={82} /></div>
      <div className="inn">
        <div className="fg">
          <div>
            <Title text={["Gift er bland växthusen", "Get married among the greenhouses"]} />
            <p className="gap">{t(["Vigseln kan hållas vid vår lilla sjö, eller i den gamla biskopssalen om vädret inte vill. Sedan middag vid långbord under glastak.", "Hold the ceremony by our small lake, or in the old Bishop’s Hall if the weather turns. Then dinner at long tables under glass."])}</p>
            <div className="ask"><label htmlFor="gs">{t(["Hur många blir ni?", "How many are you?"])}</label><output htmlFor="gs">{n}</output></div>
            <input id="gs" type="range" min={2} max={120} value={n} onChange={(e) => setN(+e.target.value)} />
            <p className="msg" aria-live="polite">{msg}</p>
            <a className="btn" href={`${WEBOOK}/contact/${en ? "en" : "se"}`}>{t(["Be om en rundtur", "Ask for a tour"])}</a>
          </div>
          <ul className="ven">
            {VENUES.map((v) => {
              const ok = n >= v.min && n <= v.max;
              return (
                <li key={v.img} className={ok ? "" : "no"}>
                  <Photo name={v.img} alt="" sizes="(max-width:820px) 40vw, 260px" />
                  <div><strong>{t(v.name)}</strong>{t(v.cap)}<br /><span className="fit">{ok ? t(["Passar er", "Fits your party"]) : n < v.min ? t(["Lite stort för er", "A little large for you"]) : t(["För litet för er", "Too small for you"])}</span></div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="duo">
          <Photo name="langbord" alt={t(["Långbord dukat med blommor och gröna servetter", "Long table set with flowers and green napkins"])} sizes="(max-width:820px) 100vw, 55vw" />
          <Photo name="vaxthus" alt={t(["Växthusen i ekobyn en sommardag", "The greenhouses on a summer day"])} sizes="(max-width:820px) 80vw, 38vw" />
        </div>
      </div>
    </section>
  );
}

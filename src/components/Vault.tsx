"use client";
import Image from "next/image";
import { useSeen } from "@/lib/hooks";
import { PHONE, TEL } from "@/lib/site";
import { useLang } from "./Lang";
import { Title } from "./Title";

/** Valvet är mörkt tills man kommer dit. Då tänds ljusen, ett i taget. */
export function Vault() {
  const { t } = useLang();
  const [ref, lit] = useSeen<HTMLElement>("0px 0px -45% 0px");
  return (
    <section ref={ref} className={`valv ${lit ? "lit" : ""}`} id="valvet">
      <div className="vp" aria-hidden="true"><div className="box">
        <Image src="/img/valv.webp" alt="" fill sizes="(max-width:820px) 180vw, 100vw" quality={82} />
        <span style={{ left: "41.5%", top: "21%" }}><i /></span><span style={{ left: "63%", top: "31%" }}><i /></span>
      </div></div>
      <div className="inn">
        <Title text={["Det gamla valvet", "The old vault"]} />
        <p>{t(["Gårdens äldsta rum, dukat till middag i levande ljus. Bokas på telefon.", "The oldest room on the estate, set for dinner by candlelight. Booked by phone."])}</p>
        <a className="btn" href={TEL}>{t([`Ring ${PHONE}`, `Call ${PHONE}`])}</a>
      </div>
    </section>
  );
}

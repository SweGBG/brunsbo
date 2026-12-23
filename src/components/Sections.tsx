"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useSeen } from "@/lib/hooks";
import { ADDRESS, EMAIL, LIVE, MEETINGS, PHONE, TEL, WEBOOK } from "@/lib/site";
import { useLang } from "./Lang";
import { Photo } from "./Photo";
import { Title } from "./Title";

export function Meetings() {
  const { t } = useLang();
  const [ref, seen] = useSeen<HTMLDListElement>();
  return (
    <section className="konf" id="konferens"><div className="inn kg">
      <Photo name="konferens" alt={t(["Konferensrum med trägolv, orgel och projektor", "Meeting room with wooden floor, organ and projector"])} sizes="(max-width:820px) 100vw, 46vw" />
      <div>
        <Title text={["Möten med trägolv och utsikt över dammen", "Meetings with wooden floors and a view of the pond"]} />
        <dl ref={ref} className={seen ? "in" : ""}>{MEETINGS.map((m, i) => <div key={m.name[0]} style={{ "--i": i } as CSSProperties}><dt>{t(m.name)}</dt><dd>{t(m.text)}</dd></div>)}</dl>
        <a className="btn lt" href={`${WEBOOK}/bookservice/3/se`}>{t(["Boka konferens", "Request a meeting"])}</a>
      </div>
    </div></section>
  );
}

export function Values() {
  const { t } = useLang();
  return (
    <section id="varderingar"><div className="inn val">
      <Title text={["All vinst går tillbaka, så att fler kan få en väg in i arbetslivet", "All profit is reinvested to help more people into work"]} />
      <div>
        <p>{t(["Vi anställer människor som står lite längre från arbetsmarknaden och utbildar dem här. Det bygger kunskapen som ett hotell och en restaurang behöver, och vi har inte haft samma personalbrist som många andra.", "We hire people who stand a little further from the job market and train them here. It builds the skills a hotel and restaurant needs, and it means we have not had the staff shortages many others have."])}</p>
        <p>{t(["2022 fick vi utmärkelsen Det goda exemplet av Samordningsförbundet, Skara kommun och Arbetsförmedlingen.", "In 2022 we received the award Det goda exemplet (The Good Example), given by Samordningsförbundet, the municipality of Skara and the Swedish Public Employment Service."])}</p>
        <a className="lnk" href={`${WEBOOK}/navmenusix/se`}>{t(["Mer om vårt hållbarhetsarbete", "More about our sustainability work"])}</a>
      </div>
    </div></section>
  );
}

export function Footer() {
  const { t } = useLang();
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <footer id="kontakt"><div className="inn">
      <div className="ft">
        <div ref={ref} className={`em ${seen ? "in" : ""}`}><Image src="/img/logo.webp" unoptimized alt="Brunsbo Gästgifveri" width={150} height={152} /></div>
        <div><h3>{t(["Hitta hit", "Find us"])}</h3><p>{ADDRESS.street}<br />{ADDRESS.zip} {ADDRESS.city}</p><a href="https://www.google.com/maps/search/?api=1&query=Brunsbo+G%C3%A4stgifveri+Skara">{t(["Öppna i Google Maps", "Open in Google Maps"])}</a></div>
        <div><h3>{t(["Prata med oss", "Talk to us"])}</h3><a href={TEL}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>{t(["Receptionen är öppen 06.00–22.00 varje dag", "Reception open daily 06.00–22.00"])}</p></div>
        <div><h3>{t(["Följ oss", "Follow us"])}</h3><a href="https://www.instagram.com/brunsbo_gastgifveri/">Instagram</a><a href="https://www.facebook.com/brunsbo">Facebook</a></div>
      </div>
      <div className="end">
        <span>{LIVE ? "© Brunsbo Gästgifveri" : t(["Designförslag. Den riktiga sajten finns på brunsbo.se.", "Design proposal. The live site is brunsbo.se."])}</span>
        <a href="https://www.swegbg.com">{t(["Skapad av SweGBG.com", "Made by SweGBG.com"])}</a>
      </div>
    </div></footer>
  );
}

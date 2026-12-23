import Image from "next/image";
import { Day } from "@/components/Day";
import { Header, MobileBar } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LangProvider } from "@/components/Lang";
import { Party } from "@/components/Party";
import { Rooms } from "@/components/Rooms";
import { Footer, Meetings, Values } from "@/components/Sections";
import { Vault } from "@/components/Vault";

export default function Page() {
  return (
    <LangProvider>
      <div className="intro" aria-hidden="true"><Image src="/img/logo.webp" unoptimized alt="" width={220} height={222} priority /></div>
      <a className="skip" href="#rum">Hoppa till innehållet</a>
      <Header />
      <main><Hero /><Rooms /><Day /><Vault /><Party /><Meetings /><Values /></main>
      <Footer />
      <MobileBar />
    </LangProvider>
  );
}

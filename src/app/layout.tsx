import type { Metadata, Viewport } from "next";
import "@fontsource/gloock/latin-400.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "./globals.css";
import { LIVE } from "@/lib/site";

export const metadata: Metadata = {
  title: LIVE ? "Brunsbo Gästgifveri | Hotell och restaurang i Skara" : "Brunsbo Gästgifveri – designförslag",
  description: "Hotell, restaurang och fest på en 700 år gammal biskopsgård utanför Skara.",
  robots: LIVE ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#12140f" };

// Körs före första målningen: visar introt en gång per besök och slår på animationerna.
const boot = `var h=document.documentElement;h.classList.add('js');try{if(sessionStorage.seen)h.classList.add('seen');sessionStorage.seen=1}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{ __html: boot }} />{children}</body>
    </html>
  );
}

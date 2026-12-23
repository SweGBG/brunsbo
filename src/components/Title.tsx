"use client";
import { Fragment, type CSSProperties } from "react";
import { useSeen } from "@/lib/hooks";
import type { Txt } from "@/lib/site";
import { useLang } from "./Lang";

/** Rubrik där orden stiger fram ett i taget. */
export function Title({ text, as: Tag = "h2" }: { text: Txt; as?: "h1" | "h2" | "h3" }) {
  const { t } = useLang();
  const [ref, seen] = useSeen<HTMLHeadingElement>();
  return (
    <Tag ref={ref} className={`tt ${seen ? "in" : ""}`}>
      {t(text).split(" ").map((w, i) => (
        <Fragment key={i}><span className="w"><span style={{ "--i": i } as CSSProperties}>{w}</span></span> </Fragment>
      ))}
    </Tag>
  );
}

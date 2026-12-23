"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import { useSeen } from "@/lib/hooks";

/** Foto som öppnar sig när det syns och sedan glider lite långsammare än sidan. */
export function Photo({ name, alt, sizes, className = "", still, children }: { name: string; alt: string; sizes: string; className?: string; still?: boolean; children?: ReactNode }) {
  const [ref, seen] = useSeen<HTMLElement>("0px 0px -8% 0px");
  return (
    <figure ref={ref} className={`ph ${seen ? "in" : ""} ${still ? "still" : ""} ${className}`}>
      <div className="phc"><Image src={`/img/${name}.webp`} alt={alt} fill sizes={sizes} quality={82} />{children}</div>
    </figure>
  );
}

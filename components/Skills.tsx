"use client";
import { SKILLS_ROW_1, SKILLS_ROW_2 } from "@/lib/data";
import { SplitHeading } from "./Reveal";

function Row({ items, dir }: { items: string[]; dir: "left" | "right" }) {
  const list = [...items, ...items];
  return (
    <div className="marquee overflow-hidden">
      <div className={`flex w-max gap-4 ${dir === "left" ? "marquee-left" : "marquee-right"}`}>
        {list.map((s, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-white/10 px-8 py-4 text-3xl font-bold tracking-tight transition-colors hover:border-lime hover:bg-lime hover:text-black md:px-12 md:py-6 md:text-6xl">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden py-32">
      <div className="px-5 md:px-12">
        <SplitHeading n="05" className="text-6xl md:text-[9vw]" lines={[{ text: "Tools I trust" }, { text: "to ship", dim: true }]} />
      </div>
      <div className="space-y-4">
        <Row items={SKILLS_ROW_1} dir="left" />
        <Row items={SKILLS_ROW_2} dir="right" />
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { SplitHeading } from "./Reveal";

export default function Projects() {
  const [open, setOpen] = useState<number | null>(0);
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="work" className="px-5 py-32 md:px-12">
      <SplitHeading n="02" className="text-6xl md:text-[9vw]" lines={[{ text: "Work I've" }, { text: "delivered", dim: true }]} />
      <p className="mt-8 max-w-xl text-white/50">Real products, live today. Open any project to see the problem, what I built and the tech behind it.</p>

      <ul onMouseLeave={() => setHover(null)} className="mt-16 border-t border-white/10">
        {PROJECTS.map((pr, i) => {
          const isOpen = open === i;
          return (
            <motion.li key={pr.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08, duration: 0.7 }}
              className={`border-b border-white/10 transition-opacity duration-300 ${hover !== null && hover !== i && !isOpen ? "opacity-40" : ""}`}>
              <button onClick={() => setOpen(isOpen ? null : i)} onMouseEnter={() => setHover(i)} aria-expanded={isOpen} data-cursor={isOpen ? "Close" : "Open"}
                className="group flex w-full items-center justify-between gap-6 py-8 text-left md:py-10">
                <div className="flex items-baseline gap-6">
                  <span className="text-sm text-white/30">0{i + 1}</span>
                  <div>
                    <h3 className={`text-4xl font-bold tracking-tight transition-all duration-500 md:text-7xl ${isOpen ? "text-accent" : "group-hover:translate-x-4"}`}>{pr.title}</h3>
                    <p className="mt-2 text-sm uppercase tracking-widest text-white/40">{pr.type}</p>
                  </div>
                </div>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-45 border-accent bg-accent text-black" : "border-white/15 group-hover:border-white"}`}>
                  <Plus className="h-5 w-5" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <div className="grid gap-10 pb-12 lg:grid-cols-[1fr_1.3fr]">
                      {pr.image ? (
                        <div className="self-start overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-2xl">
                          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                            <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-1 text-xs text-white/40">{pr.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                          </div>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={pr.image} alt={`${pr.title} screenshot`} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                        </div>
                      ) : pr.cover ? (
                        <div className="relative self-start overflow-hidden rounded-3xl">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={pr.cover} alt={`${pr.title} — illustrative photo`} loading="lazy" className="block aspect-[4/3] w-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <span className="absolute bottom-5 left-6 text-3xl font-bold tracking-tighter text-white">{pr.title}</span>
                          <span className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-widest text-white/70 backdrop-blur">Illustrative photo</span>
                        </div>
                      ) : (
                        <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl p-8"
                          style={{ background: `linear-gradient(135deg, ${pr.from}, ${pr.to})` }}>
                          <span className="text-xs font-bold uppercase tracking-widest text-white/80">{pr.type}</span>
                          <span className="text-5xl font-bold leading-none tracking-tighter text-white">{pr.title}</span>
                        </div>
                      )}
                      <div className="space-y-8">
                        <div className="grid gap-8 md:grid-cols-2">
                          <div><p className="mb-2 text-xs uppercase tracking-widest text-accent">The problem</p><p className="leading-relaxed text-white/65">{pr.problem}</p></div>
                          <div><p className="mb-2 text-xs uppercase tracking-widest text-lime">What I built</p><p className="leading-relaxed text-white/65">{pr.solution}</p></div>
                        </div>
                        <ul className="space-y-2 border-t border-white/10 pt-6">
                          {pr.highlights.map((h) => <li key={h} className="flex gap-3 text-white/80"><span className="text-lime">✓</span>{h}</li>)}
                        </ul>
                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                          <div className="flex flex-wrap gap-2">{pr.stack.map((t) => <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-wider text-white/60">{t}</span>)}</div>
                          {pr.href ? (
                            <a href={pr.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit"
                              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-accent">
                              View live <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-white/60">
                              Private client tool · demo on request
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

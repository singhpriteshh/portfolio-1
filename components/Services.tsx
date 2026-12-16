"use client";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/data";
import { SplitHeading } from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="px-5 py-32 md:px-12">
      <SplitHeading n="01" className="text-6xl md:text-[9vw]" lines={[{ text: "What I can" }, { text: "build for you", dim: true }]} />
      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (i % 2) * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
            <div className="absolute inset-0 -z-0 translate-y-full bg-accent transition-transform duration-500 group-hover:translate-y-0" />
            <div className="relative z-10 transition-colors duration-500 group-hover:text-black">
              <span className="text-sm text-white/30 transition-colors duration-500 group-hover:text-black/50">{s.n}</span>
              <h3 className="mt-10 text-3xl font-bold tracking-tight md:text-4xl">{s.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-white/55 transition-colors duration-500 group-hover:text-black/70">{s.desc}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {s.tags.map((t) => <span key={t} className="rounded-full border border-current/20 px-3 py-1 text-xs uppercase tracking-wider opacity-70">{t}</span>)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { PROCESS } from "@/lib/data";
import { SplitHeading } from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="px-5 py-32 md:px-12">
      <SplitHeading n="03" className="text-6xl md:text-[9vw]" lines={[{ text: "How we" }, { text: "work together", dim: true }]} />
      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-4">
        {PROCESS.map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.12, duration: 0.7 }}
            className="group bg-[#0a0a0a] p-8 transition-colors hover:bg-[#141414] md:min-h-[320px] md:p-10">
            <span className="text-6xl font-bold text-accent/30 transition-colors group-hover:text-accent">{p.n}</span>
            <h3 className="mt-16 text-2xl font-bold">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/50">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

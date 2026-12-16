"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";
import { SplitHeading } from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const h = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="px-5 py-32 md:px-12">
      <SplitHeading n="04" className="text-6xl md:text-[9vw]" lines={[{ text: "2 Years of" }, { text: "Experience", dim: true }]} />
      <div ref={ref} className="relative ml-2 md:ml-6">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
        <motion.div className="absolute left-0 top-0 w-px origin-top bg-accent" style={{ scaleY: h, height: "100%" }} />
        <div className="space-y-20">
          {EXPERIENCE.map((e, i) => (
            <motion.article key={e.company} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative grid gap-4 pl-8 md:grid-cols-[260px_1fr] md:pl-14">
              <span className="absolute -left-[5px] top-3 h-[11px] w-[11px] rounded-full bg-accent shadow-[0_0_0_6px_rgba(255,77,0,.18)] transition-transform group-hover:scale-150" />
              <p className="pt-1 text-sm uppercase tracking-widest text-white/40">{e.period}</p>
              <div>
                <h3 className="text-3xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-5xl">{e.company}</h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-white/55">{e.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

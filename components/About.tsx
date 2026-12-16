"use client";
import { useRef } from "react";
import { motion, MotionValue, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { PROFILE } from "@/lib/data";

function Word({ w, range, p }: { w: string; range: [number, number]; p: MotionValue<number> }) {
  const o = useTransform(p, range, [0.15, 1]);
  return <motion.span style={{ opacity: o }} className="mr-[0.25em] inline-block">{w}</motion.span>;
}

function TiltImage() {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  return (
    <div style={{ perspective: 900 }} className="mx-auto w-full max-w-sm">
      <motion.div style={{ rotateX: rx, rotateY: ry }} data-cursor="Hi!"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18);
        }}
        onMouseLeave={() => { rx.set(0); ry.set(0); }}
        className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#151312]">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent opacity-60 blur-3xl" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/profile.jpg" alt={`${PROFILE.name}, freelance full-stack developer`} className="relative h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
      </motion.div>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = PROFILE.about.split(" ");
  return (
    <section id="about" className="px-5 py-32 md:px-12 md:py-48">
      <div className="mb-16 flex items-center gap-4 text-sm uppercase tracking-[0.25em] text-white/40"><span className="h-px w-12 bg-accent" />Who you'll be working with</div>
      <div className="grid items-center gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p ref={ref} className="text-3xl font-medium leading-[1.25] tracking-tight md:text-5xl">
            {words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            {["Problem Solver", "System Designer", "Figma", "ReactJS"].map((t, i) => (
              <motion.span key={t} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }} whileHover={{ y: -4, backgroundColor: i % 2 ? "#c5ff41" : "#ff4d00", color: "#000" }}
                className="rounded-full border border-white/15 px-5 py-2 text-sm uppercase tracking-wider">{t}</motion.span>
            ))}
          </div>
        </div>
        <TiltImage />
      </div>
    </section>
  );
}

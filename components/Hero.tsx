"use client";
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PROFILE, STATS } from "@/lib/data";
import Magnetic from "./Magnetic";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const WORDS = ["WEB & MOBILE", "PRODUCTS"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(50), my = useMotionValue(40);
  const spot = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(255,77,0,.22), transparent 60%)`;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const x1 = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen flex-col justify-end overflow-hidden px-5 pb-24 pt-32 md:px-12"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100); my.set(((e.clientY - r.top) / r.height) * 100);
      }}>
      <motion.div className="absolute inset-0" style={{ background: spot }} />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.div style={{ y, opacity: fade }} className="relative">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3 }}
          className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm uppercase tracking-[0.2em] text-white/60">
          <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" /></span>
          {PROFILE.name} · Freelance full-stack developer · Open for new projects
        </motion.p>

        <h1 className="sr-only">Freelance full-stack developer — I build web and mobile products</h1>
        <p aria-hidden className="mb-3 text-lg text-white/50 md:text-2xl">I build</p>
        {WORDS.map((w, i) => (
          <motion.div key={w} style={{ x: i === 0 ? x1 : x2 }} className="overflow-hidden">
            <div aria-hidden className={`flex text-[13vw] font-bold leading-[0.85] tracking-tighter md:text-[11vw] ${i === 1 ? "outline-text" : ""}`}>
              {w.split("").map((c, j) => (
                <motion.span key={j} className="inline-block whitespace-pre"
                  initial={{ y: "110%", rotate: 8 }} animate={{ y: 0, rotate: 0 }}
                  whileHover={{ y: -12, color: "#ff4d00" }}
                  transition={{ duration: 0.9, delay: 2.0 + i * 0.25 + j * 0.04, ease: [0.22, 1, 0.36, 1] }}>
                  {c}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8, duration: 0.8 }}
          className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-white/60">{PROFILE.tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href="#contact" data-cursor="Let's talk" className="inline-block rounded-full bg-accent px-8 py-4 font-bold text-black">Start a project</a>
              </Magnetic>
              <Magnetic>
                <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-medium transition-colors hover:border-white">
                  See my work <ArrowDown className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </div>
          <div className="flex gap-10 lg:justify-end">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-bold tabular-nums md:text-5xl"><Counter to={s.value} suffix={s.suffix} /></p>
                <p className="mt-1 max-w-[90px] text-[11px] uppercase leading-tight tracking-widest text-white/40">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

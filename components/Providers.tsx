"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Cursor from "./Cursor";
import { ProgressRing, SideIndex, Spotlight } from "./Chrome";

function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.min(100, v + Math.ceil(Math.random() * 9))), 55);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (n >= 100) { const t = setTimeout(onDone, 350); return () => clearTimeout(t); }
  }, [n, onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-between bg-accent p-6 md:p-12 text-black"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <p className="text-sm font-medium uppercase tracking-widest">Pritesh Singh — Portfolio</p>
      <p className="text-[22vw] md:text-[14vw] font-bold leading-[0.8] tabular-nums">{n}</p>
    </motion.div>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09 });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
      <Cursor />
      <div data-ready={!loading} className="relative">
        <Spotlight />
        <SideIndex />
        <ProgressRing progress={scrollYProgress} />
        <div className="relative z-10">{children}</div>
      </div>
    </>
  );
}

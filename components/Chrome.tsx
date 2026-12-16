"use client";
import { useEffect, useState } from "react";
import { motion, MotionValue, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { NAV } from "@/lib/data";

/** Brittany-Chiang-style soft glow that follows the cursor across the whole page. */
export function Spotlight() {
  const x = useMotionValue(-500), y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgba(255,77,0,.10), transparent 70%)`;
  useEffect(() => {
    const m = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[5]" style={{ background: bg }} />;
}

/** Fixed section index on the left: the active section's line grows and its label lights up. */
export function SideIndex() {
  const [active, setActive] = useState("#top");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["#top", ...NAV.map((n) => n.href)].forEach((h) => { const el = document.querySelector(h); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <ul className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex">
      {NAV.map((n, i) => {
        const on = active === n.href;
        return (
          <li key={n.href}>
            <a href={n.href} className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]">
              <span className="w-5 tabular-nums text-white/30">0{i + 1}</span>
              <motion.span className="h-px bg-accent" animate={{ width: on ? 48 : 12, opacity: on ? 1 : 0.4 }} transition={{ type: "spring", stiffness: 300, damping: 28 }} />
              <span className={`transition-colors ${on ? "text-white" : "text-white/30 group-hover:text-white/70"}`}>{n.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Round scroll-progress ring that doubles as a back-to-top button. */
export function ProgressRing({ progress }: { progress: MotionValue<number> }) {
  const p = useSpring(progress, { stiffness: 120, damping: 30 });
  return (
    <a href="#top" aria-label="Back to top" data-cursor="Top"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-black/60 backdrop-blur">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r="25" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
        <motion.circle cx="28" cy="28" r="25" fill="none" stroke="#ff4d00" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: p }} />
      </svg>
      <span className="text-lg">↑</span>
    </a>
  );
}

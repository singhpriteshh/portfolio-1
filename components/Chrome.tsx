"use client";
import { useEffect } from "react";
import { motion, MotionValue, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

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

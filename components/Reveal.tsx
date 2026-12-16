"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Per-word masked slide-up reveal for headings. */
export function SplitHeading({
  lines, className = "", as = "h2", n,
}: { n?: string; lines: { text: string; dim?: boolean }[]; className?: string; as?: "h1" | "h2" }) {
  const Tag = motion[as];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.45"] });
  const line = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  return (
    <div ref={ref} className="mb-12 md:mb-16">
    <Tag className={`font-bold uppercase leading-[0.85] tracking-tighter ${className}`}
      initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.04 }}>
      {lines.map((l, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] ${l.dim ? "outline-text" : ""}`}>
          {l.text.split(" ").map((w, j) => (
            <motion.span key={j} className="mr-[0.22em] inline-block"
              variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              {w}
            </motion.span>
          ))}
        </span>
      ))}
    </Tag>
    <div className="mt-8 flex items-center gap-4 text-sm tabular-nums text-white/40">
      {n && <span>({n})</span>}
      <div className="relative h-px bg-white/10" style={{ flex: 1 }}>
        <motion.div className="absolute inset-0 origin-left bg-accent" style={{ scaleX: line }} />
      </div>
    </div>
    </div>
  );
}

export function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

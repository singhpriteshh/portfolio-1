"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NAV } from "@/lib/data";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <motion.header
      className="fixed left-0 top-4 z-40 flex w-full justify-center px-4"
      animate={{ y: hidden ? -100 : 0 }} transition={{ duration: 0.4 }}>
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1.5 backdrop-blur-xl">
        <a href="#top" className="mr-1 grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-bold text-black">P</a>
        {NAV.map((n) => (
          <Magnetic key={n.href} strength={0.25}>
            <a href={n.href} className={`relative px-3 py-2 text-sm text-white/70 transition-colors hover:text-white md:px-4 ${n.mobile ? "block" : "hidden md:block"}`}>
              {active === n.href && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{n.label}</span>
            </a>
          </Magnetic>
        ))}
        <a href="#contact" data-cursor="Hire" className="ml-1 rounded-full bg-accent px-4 py-2 text-sm font-bold text-black md:px-5">Hire me</a>
      </nav>
    </motion.header>
  );
}

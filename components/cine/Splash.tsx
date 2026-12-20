"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ME } from "@/lib/cine";

/** Branded loader: waits for fonts, portrait and page load, then lifts away and starts the hero intro. */
export default function Splash({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const MIN = 1500, MAX = 6000;
    const parts = { fonts: false, img: false, load: document.readyState === "complete" };
    const img = new Image();
    img.src = ME.portrait;
    img.decode().catch(() => {}).finally(() => { parts.img = true; });
    document.fonts.ready.then(() => { parts.fonts = true; });
    const onLoad = () => { parts.load = true; };
    window.addEventListener("load", onLoad);

    let shown = 0, raf = 0, done = false;
    const tick = () => {
      const t = performance.now() - start;
      const real = ((+parts.fonts + +parts.img + +parts.load) / 3) * 100;
      const timed = Math.min(100, (t / MIN) * 100);
      const target = t > MAX ? 100 : Math.min(real, timed);
      shown += (target - shown) * 0.12;
      if (target >= 100 && shown > 99) shown = 100;
      setPct(Math.round(shown));
      if (shown >= 100 && !done) {
        done = true;
        const el = root.current!;
        gsap.timeline({ onComplete: () => { onDone(); } })
          .to(el.querySelector(".sp-in"), { opacity: 0, y: -20, duration: 0.45, ease: "power2.in" })
          .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.1")
          .add(() => { (window as unknown as { __cineReady?: boolean }).__cineReady = true; window.dispatchEvent(new Event("cine-ready")); }, "-=0.45");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("load", onLoad); };
  }, [onDone]);

  return (
    <div className="c-splash" ref={root} role="status" aria-label="Loading">
      <div className="sp-in">
        <p className="sp-mark">{ME.first.toLowerCase()}<i /></p>
        <p className="c-mono sp-sub">Full-stack software engineer</p>
        <div className="sp-bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></div>
        <p className="c-mono sp-pct">{String(pct).padStart(3, "0")}</p>
      </div>
      <svg className="sp-arc" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden><path d="M0 0 L0 0 C 25 22, 75 22, 100 0 Z" fill="#07080c" /></svg>
    </div>
  );
}

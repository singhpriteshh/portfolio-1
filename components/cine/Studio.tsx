"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { FILMS } from "@/lib/cine";
import { pinSection, storyTrigger } from "@/lib/cine-scroll";
import Curve from "./Curve";

const PER = 0.8; // screens of scroll per film

function Screen({ f }: { f: (typeof FILMS)[number] }) {
  return (
    <div className="scr">
      {f.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={f.image} alt={`${f.title} screen`} loading="lazy" />
      ) : f.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={f.cover} alt={`${f.title}`} loading="lazy" style={{ objectPosition: "center" }} />
      ) : (
        <div className="ph" style={{ background: `linear-gradient(135deg, ${f.from}, ${f.to})` }}>
          <span className="c-mono" style={{ color: "rgba(255,255,255,.8)" }}>{f.type}</span>
          <b>{f.title}</b>
        </div>
      )}
    </div>
  );
}

export default function Studio() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const story = Math.max(1, FILMS.length * PER);

  useLayoutEffect(() => {
    const root = sec.current!;
    const ctx = gsap.context(() => {
      const films = gsap.utils.toArray<HTMLElement>(".c-studio .film");
      const N = films.length;
      const ease = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
      const set = (progress: number) => {
        // curved reel: each film dwells facing us, then the ring turns to the next
        const raw = Math.min(N - 1, Math.max(0, progress * (N - 1)));
        const i0 = Math.min(N - 2, Math.floor(raw));
        const pos = N === 1 ? 0 : i0 + ease((raw - i0 - 0.22) / 0.56);
        const vw = window.innerWidth;
        const fw = vw < 860 ? vw * 0.84 : Math.min(vw * 0.64, window.innerHeight * 0.78, 980);
        const gap = fw * 0.86;
        films.forEach((el, i) => {
          const t = i - pos, c = gsap.utils.clamp(-1.4, 1.4, t);
          gsap.set(el, {
            x: t * gap, rotateY: -c * 54, z: -Math.abs(c) * 40, scale: 1 - Math.min(Math.abs(c), 1.2) * 0.1, zIndex: 10 - Math.round(Math.abs(t) * 3),
            opacity: 1 - Math.min(Math.max(Math.abs(t) - 1.15, 0) * 2.2, 1), transformPerspective: 1400,
          });
        });
        setActive((a) => { const n = gsap.utils.clamp(0, N - 1, Math.round(pos)); return n === a ? a : n; });
      };
      set(0);
      gsap.timeline({ scrollTrigger: storyTrigger(root, story, { scrub: true, onUpdate: (s) => set(s.progress) }) });
      pinSection("studio", root, inner.current!, story);
    }, sec);
    return () => ctx.revert();
  }, [story]);

  const f = FILMS[active];
  return (
    <section className="c-sec c-studio" id="studio" ref={sec}>
      <Curve fill="#07080c" />
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="glow" />
          <div className="floor" />
          <div className="head">
            <div><p className="c-label">Selected work</p><p className="c-mono" style={{ color: "var(--dim)", marginTop: 14 }}>Now screening</p></div>
            <p className="big">{String(active + 1).padStart(2, "0")} <small>/ {String(FILMS.length).padStart(2, "0")}</small></p>
          </div>
          <div className="stage">
            {FILMS.map((fl, i) => (
              <div className="film" key={fl.title}>
                <Screen f={fl} />
                <div className="refl" aria-hidden><Screen f={fl} /></div>
                <button aria-label={`Open ${fl.title}`} onClick={() => setOpen(i)} style={{ position: "absolute", inset: 0 }} />
              </div>
            ))}
          </div>
          <div className="cap">
            <div>
              <p className="kind c-mono">{f.type}</p>
              <h3>{f.title}</h3>
              <p>{f.blurb}</p>
            </div>
            <button className="c-mono" onClick={() => setOpen(active)}>Watch full screen ↗</button>
          </div>
        </div>
      </div>
      {open !== null && createPortal(
        <div className="c-light" role="dialog" aria-modal onClick={() => setOpen(null)}>
          <button className="c-mono" onClick={() => setOpen(null)}>Close ✕</button>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            {FILMS[open].image || FILMS[open].cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={FILMS[open].image || FILMS[open].cover} alt={FILMS[open].title} />
            ) : (
              <div className="ph" style={{ aspectRatio: "16/9", padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between", background: `linear-gradient(135deg, ${FILMS[open].from}, ${FILMS[open].to})` }}>
                <span className="c-mono">{FILMS[open].type}</span>
                <b className="c-serif" style={{ fontSize: "clamp(36px,6vw,80px)" }}>{FILMS[open].title}</b>
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}

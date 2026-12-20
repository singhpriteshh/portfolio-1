"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT, ME, WHY } from "@/lib/cine";
import { pinSection, storyTrigger } from "@/lib/cine-scroll";
import Curve from "./Curve";

const STORY = 6.55;

export default function Door() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const root = sec.current!;
    const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

    // geometry of the arch, in px (kept in sync with the CSS variables)
    const geo = () => {
      const vw = window.innerWidth, vh = window.innerHeight, small = vw <= 860;
      const aw = Math.min(small ? 300 : 440, vw * (small ? 0.74 : 0.78));
      const ah = Math.min(small ? vh * 0.62 : vh * 0.76, small ? 520 : 780);
      return { vw, vh, aw, ah, top: (vh - ah) / 2, side: (vw - aw) / 2, r: aw / 2 };
    };
    // k = 0 → arch, k = 1 → full bleed. Tweened numerically (browsers shorten clip-path strings, which breaks string tweens).
    const clipAt = (k: number) => { const g = geo(), f = 1 - k; return `inset(${g.top * f}px ${g.side * f}px ${g.top * f}px ${g.side * f}px round ${g.r * f}px ${g.r * f}px 0px 0px)`; };
    const aboutK = { k: 0 }, panelK = { k: 1 };
    const applyAbout = () => { const el = q(".about"); el.style.clipPath = clipAt(aboutK.k); };
    const applyPanel = () => { const el = q(".panel"); el.style.clipPath = clipAt(panelK.k); };

    // thin lines from the arch to the four counters
    const drawLines = () => {
      const s = svg.current!; const sr = s.getBoundingClientRect(); const g = geo();
      const ax0 = g.side, ax1 = g.side + g.aw, ay0 = g.top + g.r, ay1 = g.top + g.ah;
      const pts: [string, number, number][] = [["tl", ax0, ay0 + 20], ["tr", ax1, ay0 + 20], ["bl", ax0, ay1 - 40], ["br", ax1, ay1 - 40]];
      pts.forEach(([k, ax, ay]) => {
        const c = q(`.cnt.${k}`).getBoundingClientRect();
        const left = k === "tl" || k === "bl";
        const x = (left ? c.right + 14 : c.left - 14) - sr.left, y = (k[0] === "t" ? c.bottom - 22 : c.top + 24) - sr.top;
        const p = s.querySelector<SVGPathElement>(`.l-${k}`)!;
        const midX = left ? x + (ax - x) * 0.45 : x - (x - ax) * 0.45;
        p.setAttribute("d", `M${x} ${y} L${midX} ${y} L${ax} ${ay}`);
        const len = p.getTotalLength(); p.style.strokeDasharray = `${len}`; p.dataset.len = `${len}`;
      });
    };

    const ctx = gsap.context(() => {
      const cnts = qa(".cnt");
      const counters = WHY.counters.map((c, i) => ({ el: cnts[i].querySelector<HTMLElement>(".num")!, c }));

      drawLines();
      gsap.set(".c-door .lines path", { strokeDashoffset: (_i, t: SVGPathElement) => Number(t.dataset.len || 0) });
      gsap.set(".c-door .arch-in", { opacity: 0 });
      gsap.set(".c-door .leaf", { opacity: 0, transformPerspective: 1500 });
      gsap.set(".c-door .about", { opacity: 0 }); applyAbout();
      gsap.set(".c-door .about-in", { scale: 0.62 });
      applyPanel();
      gsap.set(".c-door .about-in .rv", { opacity: 0, y: 30 });
      gsap.set(".c-door .peek", { opacity: 0, y: 24 });

      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: storyTrigger(root, STORY, { scrub: 0.6 }) });

      // 0 → 0.8  the full-bleed panel shrinks into a tall arch
      tl.to(".c-door .why-word", { opacity: 0, scale: 0.8, duration: 0.5 }, 0.1)
        .to(panelK, { k: 0, duration: 0.8, ease: "power2.inOut", onUpdate: applyPanel }, 0.15)
        .to(".c-door .panel .grid", { opacity: 0, duration: 0.5 }, 0.2)
        .to(".c-door .arch-in", { opacity: 1, duration: 0.4 }, 0.7)
        // counters + lines
        .to(".c-door .cnt", { opacity: 1, duration: 0.3, stagger: 0.12 }, 0.85)
        .to(".c-door .lines path", { strokeDashoffset: 0, duration: 0.5, stagger: 0.1 }, 0.95)
        .to(".c-door .hint", { opacity: 1, duration: 0.3 }, 1.2);
      counters.forEach(({ el, c }, i) => {
        if (c.value === null) return;
        const o = { v: 0 };
        tl.to(o, { v: c.value, duration: 0.8, onUpdate: () => { el.textContent = String(Math.round(o.v)); } }, 0.95 + i * 0.1);
      });

      // 1.6  the arch becomes two door leaves
      tl.to(".c-door .arch-in", { opacity: 0, duration: 0.2 }, 2.95)
        .to(".c-door .hint", { opacity: 0, duration: 0.2 }, 2.95)
        .set(".c-door .leaf", { opacity: 1 }, 3.10)
        .set(".c-door .panel", { opacity: 0 }, 3.10)
        .set(".c-door .about", { opacity: 1 }, 3.10)
        // doors swing open
        .to(".c-door .leaf.l", { rotateY: -108, filter: "brightness(.45)", duration: 0.9, ease: "power2.inOut" }, 3.20)
        .to(".c-door .leaf.r", { rotateY: 108, filter: "brightness(.45)", duration: 0.9, ease: "power2.inOut" }, 3.20)
        .to(".c-door .about-in", { scale: 0.78, duration: 0.9 }, 3.20)
        .to(".c-door .peek", { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 3.25)
        // camera walks through
        .to(".c-door .leaf", { opacity: 0, duration: 0.25 }, 3.80)
        .to(".c-door .cnt, .c-door .lines", { opacity: 0, duration: 0.3 }, 3.90)
        .to(".c-door .rig", { scale: 5.2, duration: 0.9, ease: "power2.in" }, 4.05)
        .to(aboutK, { k: 1, duration: 0.9, ease: "power2.in", onUpdate: applyAbout }, 4.05)
        .to(".c-door .about-in", { scale: 1, duration: 0.9, ease: "power2.in" }, 4.05)
        .to(".c-door .rig", { opacity: 0, duration: 0.2 }, 4.70)
        .to(".c-door .peek", { opacity: 0, y: -16, duration: 0.3 }, 3.85)
        // about reveals
        .to(".c-door .about-in .rv", { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }, 4.50)
        // hold ~ 3.9 → 4.3, then the exit
        .to(".c-door .about-in .rv", { opacity: 0, duration: 0.25 }, 5.75)
        .to(".c-door .leaf", { opacity: 1, duration: 0.1 }, 5.80)
        .to(".c-door .rig", { opacity: 1, duration: 0.1 }, 5.80)
        .to(".c-door .rig", { scale: 1, duration: 0.5, ease: "power2.out" }, 5.80)
        .to(aboutK, { k: 0, duration: 0.5, ease: "power2.out", onUpdate: applyAbout }, 5.80)
        .to(".c-door .about-in", { scale: 0.7, duration: 0.5 }, 5.80)
        .to(".c-door .leaf.l", { rotateY: 0, filter: "brightness(1)", duration: 0.45, ease: "power2.inOut" }, 6.00)
        .to(".c-door .leaf.r", { rotateY: 0, filter: "brightness(1)", duration: 0.45, ease: "power2.inOut" }, 6.00)
        .to(".c-door .about", { opacity: 0, duration: 0.15 }, 6.35)
        .to(".c-door .rig", { opacity: 0, duration: 0.15 }, 6.40);

      pinSection("door", root, inner.current!, STORY);
    }, sec);

    const onInit = () => drawLines();
    ScrollTrigger.addEventListener("refreshInit", onInit);
    return () => { ScrollTrigger.removeEventListener("refreshInit", onInit); ctx.revert(); };
  }, []);

  return (
    <section className="c-sec c-door" id="door" ref={sec}>
      <Curve fill="#84afe5" />
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="bg-ink" />
          <div className="about">
            <div className="peek">
              <p className="c-label">About me</p>
              <h3>{ABOUT.statement[0]}<em>{ABOUT.statement[1]}</em>{ABOUT.statement[2]}</h3>
            </div>
            <div className="about-in">
              <div className="rv" style={{ position: "relative" }}>
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ME.portrait} alt={`${ME.name} portrait`} loading="lazy" />
                </div>
                <p className="frame-cap c-mono">{ABOUT.caption}</p>
              </div>
              <div>
                <p className="c-label rv">About me</p>
                <h3 className="rv">{ABOUT.statement[0]}<em>{ABOUT.statement[1]}</em>{ABOUT.statement[2]}</h3>
                <p className="para rv">{ABOUT.paragraph}</p>
                <div className="facts rv">
                  {ABOUT.facts.map((f) => (
                    <div key={f.k}><p className="k c-mono">{f.k}</p><p className={`v${f.v ? "" : " slot"}`}>{f.v ?? "—"}</p></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="panel">
            <div className="grid"><i /><i /><i /><i /></div>
            <span className="why-word" aria-hidden>WHY</span>
          </div>
          <svg className="lines" ref={svg} aria-hidden><path className="l-tl" /><path className="l-tr" /><path className="l-bl" /><path className="l-br" /></svg>
          <div className="doorway">
            <div className="rig">
              <div className="leaf l"><span className="knob" /></div>
              <div className="leaf r"><span className="knob" /></div>
            </div>
          </div>
          <div className="arch-in">
            <p className="c-label">Why me</p>
            <h2>{WHY.title[0]}<em>{WHY.title[1]}</em></h2>
            <p>{WHY.sentence}</p>
            <p className="sig">{ME.first}</p>
          </div>
          {WHY.counters.map((c, i) => (
            <div key={c.label} className={`cnt ${["tl", "tr", "bl", "br"][i]}`}>
              <p className="n"><span className="num">{c.value === null ? "—" : "0"}</span>{c.value !== null && <small>{c.suffix}</small>}</p>
              <p className="t c-mono">{c.label}</p>
            </div>
          ))}
          <p className="hint c-mono">Scroll to open the door</p>
        </div>
      </div>
    </section>
  );
}

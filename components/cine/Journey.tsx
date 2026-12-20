"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DIAL, MILESTONES } from "@/lib/cine";
import { pinSection, storyTrigger } from "@/lib/cine-scroll";
import Curve from "./Curve";

const STORY = 4;
const C = 300, R = 236;
const span = DIAL.to - DIAL.from;
const ang = (when: number) => ((when - DIAL.from) / span) * 360; // degrees clockwise from 12 o'clock
const A = MILESTONES.map((m) => ang(m.when));
const r2 = (n: number) => Math.round(n * 100) / 100; // rounded so server and browser render identical SVG numbers
const pt = (deg: number, r: number) => [r2(C + r * Math.sin((deg * Math.PI) / 180)), r2(C - r * Math.cos((deg * Math.PI) / 180))];
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

export default function Journey() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const hand = useRef<SVGGElement>(null);
  const arc = useRef<SVGCircleElement>(null);
  const [m, setM] = useState(0);
  const [year, setYear] = useState(MILESTONES[0].year);
  const circ = 2 * Math.PI * R;

  useLayoutEffect(() => {
    const root = sec.current!;
    const ctx = gsap.context(() => {
      const apply = (p: number) => {
        const pos = p * (A.length - 1);
        const i = Math.min(A.length - 2, Math.floor(pos)), f = pos - i;
        const e = smooth((f - 0.25) / 0.5);
        const deg = A[i] + (A[i + 1] - A[i]) * e;
        gsap.set(hand.current, { rotation: deg, svgOrigin: `${C} ${C}` });
        if (arc.current) arc.current.style.strokeDashoffset = String(circ * (1 - deg / 360));
        const idx = Math.round(pos);
        setM((v) => (v === idx ? v : idx));
        const yr = idx === A.length - 1 && f > 0.6 ? "Next" : String(Math.floor(DIAL.from + (deg / 360) * span));
        setYear((v) => (v === yr ? v : yr));
      };
      apply(0);
      gsap.timeline({ scrollTrigger: storyTrigger(root, STORY, { scrub: true, onUpdate: (s) => apply(s.progress) }) });
      pinSection("journey", root, inner.current!, STORY);
    }, sec);
    return () => ctx.revert();
  }, [circ]);

  const ticks = [];
  for (let q = 0; q < span * 4; q++) {
    const d = (q / (span * 4)) * 360, major = q % 4 === 0;
    const [x1, y1] = pt(d, R + 6), [x2, y2] = pt(d, R + (major ? 26 : 14));
    ticks.push(<line key={q} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#07080c" strokeOpacity={major ? 0.85 : 0.35} strokeWidth={major ? 1.6 : 1} />);
  }
  const labels = Array.from({ length: span }, (_, i) => { const [x, y] = pt((i / span) * 360, R + 48); return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontFamily="var(--f-mono)" fontSize="13" letterSpacing="2" fill="#07080c" fillOpacity=".7">{DIAL.from + i}</text>; });

  return (
    <section className="c-sec c-journey" id="journey" ref={sec}>
      <Curve fill="#84afe5" />
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="head"><p className="c-label">Journey</p><h2>Education and <em>experience</em></h2></div>
          <div className="wrap">
            <div className="dial">
              <svg viewBox="-60 -60 720 720" aria-hidden>
                <circle cx={C} cy={C} r={R} fill="none" stroke="#07080c" strokeOpacity=".22" strokeWidth="1.5" />
                <circle ref={arc} cx={C} cy={C} r={R} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ} transform={`rotate(-90 ${C} ${C})`} />
                {ticks}{labels}
                {A.map((a, i) => { const [x, y] = pt(a, R); return <circle key={i} cx={x} cy={y} r={i === m ? 7 : 4} fill={i <= m ? "#fff" : "#07080c"} stroke="#07080c" strokeWidth="1.5" style={{ transition: "all .3s" }} />; })}
                <g ref={hand}><line x1={C} y1={C} x2={C} y2={C - R + 14} stroke="#07080c" strokeWidth="3" strokeLinecap="round" /><circle cx={C} cy={C} r="9" fill="#07080c" /></g>
              </svg>
              <div className="yr" aria-live="polite">{year}</div>
            </div>
            <div className="ms">
              {MILESTONES.map((x, i) => (
                <div key={x.title} className={`m${i === m ? " on" : ""}`}>
                  <p className="c-mono">{x.period}</p><h3>{x.title}</h3><p className="pl">{x.place}</p><p>{x.line}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

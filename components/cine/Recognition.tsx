"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ACHIEVEMENTS, CERTS } from "@/lib/cine";
import { pinSection, storyTrigger } from "@/lib/cine-scroll";
import Curve from "./Curve";

const STORY = 3.5;

export default function Recognition() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const numEl = useRef<HTMLSpanElement>(null);
  const [i, setI] = useState(0);
  const [filled, setFilled] = useState(0);
  const [prog, setProg] = useState(0);

  useLayoutEffect(() => {
    const root = sec.current!;
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: storyTrigger(root, STORY, { scrub: true, onUpdate: (s) => {
        const p = s.progress, n = ACHIEVEMENTS.length;
        setI((v) => { const k = Math.min(n - 1, Math.floor(p * n)); return k === v ? v : k; });
        setProg(Math.min(1, (p * n) % 1 || (p >= 1 ? 1 : 0)));
        setFilled(Math.round(p * CERTS.length));
      } }) });
      pinSection("recog", root, inner.current!, STORY);
    }, sec);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const el = numEl.current; if (!el) return;
    const o = { v: 0 }; const a = ACHIEVEMENTS[i];
    const t = gsap.to(o, { v: a.value, duration: 1.1, ease: "power2.out", onUpdate: () => { el.textContent = `${Math.round(o.v)}${a.suffix}`; } });
    return () => { t.kill(); };
  }, [i]);

  const a = ACHIEVEMENTS[i];
  return (
    <section className="c-sec c-recog" id="recognition" ref={sec}>
      <Curve fill="#07080c" />
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="head"><p className="c-label">Recognition</p><h2>The numbers, and <em>the paper</em></h2></div>
          <div className="wrap">
            <div>
              <div className="num" key={i}><span ref={numEl}>0</span></div>
              <p className="cap">{a.caption}</p>
              <p className="sub c-mono">{a.sub}</p>
              <div className="bar"><i style={{ width: `${Math.max(6, prog * 100)}%` }} /></div>
              <p className="ctr c-mono">{String(i + 1).padStart(2, "0")} / {String(ACHIEVEMENTS.length).padStart(2, "0")} · Achievements</p>
            </div>
            <div className="reg">
              <div className="rt c-mono"><span>Certifications</span><span>{filled} / {CERTS.length}</span></div>
              {CERTS.map((c, k) => (
                <div key={k} className={`row${k < filled ? " on" : ""}${k === filled - 1 ? " new" : ""}`}>
                  <span className="no">{String(k + 1).padStart(2, "0")}</span>
                  <span className={`nm${c.name ? "" : " slot"}`}>{c.name || "Certification — add from resume"}</span>
                  <span className="is">{c.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

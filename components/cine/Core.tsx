"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CORE } from "@/lib/cine";
import { pins, pinSection, storyTrigger } from "@/lib/cine-scroll";
import Curve from "./Curve";

const PER = 1.5;
const STORY = CORE.length * PER;

const Win = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <div className="winwrap"><div className="win"><div className="wbar"><i /><i /><i /><span>{url}</span></div><div className="wbody">{children}</div></div></div>
);

function MockArt({ b }: { b: number }) {
  return (
    <Win url="artworld.shop">
      <div className="mk-chips">{["MoonLamp", "WallDecor", "Keychain", "NamePlate"].map((c, i) => <span key={c} className={`mk-chip${i === 0 ? " on" : ""}`}>{c}</span>)}</div>
      <div className="mk-grid" style={{ width: b >= 1 ? "50%" : "100%", transition: "width .6s" }}>
        {Array.from({ length: 6 }).map((_, i) => <div key={i} className={`mk-card${b >= 0 ? " on" : ""}`} style={{ transitionDelay: `${i * 90}ms` }} />)}
      </div>
      <div className={`mk-pop${b >= 1 ? " on" : ""}`}>
        <p className="c-mono" style={{ fontSize: 9, marginBottom: 10 }}>Your cart</p>
        {[0, 1, 2].map((i) => <div className="mk-row" key={i}><b /><i /></div>)}
        <div className="mk-btn">Pay with Razorpay</div>
        <div className={`mk-ok${b >= 2 ? " on" : ""}`}><div className="ring">✓</div><p style={{ fontWeight: 600 }}>Payment successful</p><p style={{ color: "#777", fontSize: 10 }}>Order placed</p></div>
      </div>
    </Win>
  );
}

function MockPhoto({ b }: { b: number }) {
  return (
    <Win url="shaadi-gallery.vercel.app">
      <span className="mk-tag" style={{ opacity: b >= 1 ? 1 : 0 }}>{b >= 2 ? "Your photos" : "Finding your face…"}</span>
      <div className="mk-photos" style={{ marginTop: b >= 1 ? 0 : -24 }}>
        {Array.from({ length: 16 }).map((_, i) => <div key={i} className={`mk-ph${b >= 2 ? (i % 5 === 1 || i === 8 || i === 13 ? " hit" : " dim") : ""}`} />)}
      </div>
      <div className="mk-scan" style={{ top: b === 1 ? "78%" : "26%", opacity: b === 1 ? 1 : 0 }} />
    </Win>
  );
}

function MockVisit({ b }: { b: number }) {
  const fields = ["Customer", "Equipment", "Activity performed"];
  return (
    <Win url="service-visits.app">
      {b === 0 && <div className="mk-form">{fields.map((f, i) => <div key={f} className={`f on`}><span>{f}</span><div><u style={{ transitionDelay: `${i * 450}ms` }}>{["Customer name", "Equipment no.", "Inspection done"][i]}</u></div></div>)}</div>}
      {b >= 1 && (
        <div className="mk-table">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className={`r${b >= 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 80}ms` }}><span><i style={{ width: `${60 + (i * 13) % 40}%` }} /></span><span><i /></span><span><i /></span><span style={{ color: i % 2 ? "#2f66b8" : "#999" }}>●</span></div>)}
        </div>
      )}
      <div className={`mk-pdf${b >= 2 ? " on" : ""}`}><div className="h" /><div className="l" /><div className="l" /><div className="l s" /><div className="l" /><div className="l s" /><span className="sg">signed</span></div>
    </Win>
  );
}

const MOCKS = [MockArt, MockPhoto, MockVisit];
const BEATS = [["The problem", "problem"], ["What I built", "built"], ["The result", "result"]] as const;

export default function Core() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [beat, setBeat] = useState(0);

  useLayoutEffect(() => {
    const root = sec.current!;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: storyTrigger(root, STORY, {
          scrub: true,
          onUpdate: (s) => {
            const p = Math.min(0.9999, s.progress) * CORE.length;
            const i = Math.floor(p), local = p - i;
            setIdx((v) => (v === i ? v : i));
            const bt = Math.min(2, Math.floor(local * 3));
            setBeat((v) => (v === bt ? v : bt));
          },
        }),
      });
      void tl;
      pinSection("core", root, inner.current!, STORY);
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section className="c-sec c-core" id="core" ref={sec}>
      <Curve fill="#07080c" />
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="top"><p className="c-label">Core projects</p><p className="ctr">{String(idx + 1).padStart(2, "0")} / {String(CORE.length).padStart(2, "0")}</p></div>
          {CORE.map((c, i) => {
            const Mock = MOCKS[i];
            const cls = i === idx ? "" : i < idx ? " off-up" : " off-down";
            return (
              <div key={c.key} className={`proj${cls}`} aria-hidden={i !== idx}>
                <div>
                  <p className="kind c-mono">{c.kind}</p>
                  <h2>{c.name}</h2>
                  <p className="hook">{c.hook}</p>
                  <div className="beats">
                    {BEATS.map(([label, key], bi) => (
                      <div key={key} className={`beat${i === idx && bi === beat ? " on" : ""}`}><p className="c-mono">{label}</p><p>{c[key]}</p></div>
                    ))}
                  </div>
                  <div className="dots">{BEATS.map((_, bi) => <i key={bi} className={i === idx && bi <= beat ? "on" : ""} style={bi < beat && i === idx ? { width: 7, background: "var(--b)" } : undefined} />)}</div>
                  <p className="stack c-mono">{c.stack.join(" · ")}</p>
                  <a className="c-pill blue" href={c.repo} target="_blank" rel="noopener noreferrer">View on GitHub<span className="ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12L12 4M6 4h6v6" /></svg></span></a>
                </div>
                <Mock b={i === idx ? beat : 0} />
              </div>
            );
          })}
          <div className="tabs" role="tablist">
            {CORE.map((c, i) => <button key={c.key} role="tab" aria-selected={i === idx} className={i === idx ? "on" : ""} onClick={() => { const p = pins.core; if (p) window.dispatchEvent(new CustomEvent("cine-scrollto", { detail: p.st.start + ((i + 0.04) / CORE.length) * p.story * window.innerHeight })); }}><b>0{i + 1}</b>{c.name}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

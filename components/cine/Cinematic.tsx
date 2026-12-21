"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ME, MENU } from "@/lib/cine";
import { pins } from "@/lib/cine-scroll";
import Hero from "./Hero";
import Door from "./Door";
import Studio from "./Studio";
import Core from "./Core";
import Skills from "./Skills";
import Journey from "./Journey";
import Recognition from "./Recognition";
import Contact from "./Contact";
import StaticView from "./StaticView";
import Splash from "./Splash";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

// where inside each pinned story a menu link should land (fraction of the story)
const JUMP: Record<string, [string, number]> = {
  about: ["door", 0.84],
  work: ["studio", 0.02],
  projects: ["core", 0.02],
  skills: ["skills", 0.95],
  journey: ["journey", 0.02],
};

export default function Cinematic() {
  const [reduced, setReduced] = useState<boolean | null>(null);
  const lenis = useRef<Lenis | null>(null);
  const [splash, setSplash] = useState(true);
  const [menu, setMenu] = useState(false);
  const jumpRef = useRef<(id: string) => void>(() => {});

  useEffect(() => {
    // reduced motion, or a very short landscape screen (phone on its side) where the pinned scenes can't fit: show the plain page
    const short = window.innerHeight < 480 && window.innerWidth > window.innerHeight;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches || short);
  }, []);

  useLayoutEffect(() => {
    if (reduced !== false) return;
    ScrollTrigger.config({ ignoreMobileResize: true });
    const l = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.current = l;
    l.stop();
    const go = () => l.start();
    window.addEventListener("cine-ready", go);
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // each next section rises over the previous one, which sinks back and darkens
    const secs = gsap.utils.toArray<HTMLElement>(".c-sec");
    const ctx = gsap.context(() => {
      secs.forEach((sec, i) => {
        const next = secs[i + 1];
        const sc = sec.querySelector<HTMLElement>(".c-scale");
        if (!next || !sc) return;
        gsap.to(sc, { scale: 0.92, filter: "brightness(.45)", ease: "none", scrollTrigger: { trigger: next, start: "top 126%", end: "top top", scrub: true } });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 600);
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", refresh);
      window.removeEventListener("cine-ready", go);
      ctx.revert();
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  const jump = (id: string) => {
    setMenu(false);
    const l = lenis.current;
    if (!l) return;
    l.start(); // scrolling is paused while the menu is open
    if (id === "contact") return l.scrollTo("#contact", { duration: 1.6 });
    const [pin, frac] = JUMP[id] ?? [];
    const p = pins[pin];
    if (!p) return;
    const vh = window.innerHeight;
    l.scrollTo(p.st.start + frac * p.story * vh, { duration: 1.8 });
  };

  useEffect(() => {
    const l = lenis.current;
    if (!l || splash) return;
    if (menu) l.stop(); else l.start();
  }, [menu, splash]);

  useEffect(() => {
    jumpRef.current = jump;
    const h = (e: Event) => jumpRef.current((e as CustomEvent<string>).detail);
    const y = (e: Event) => lenis.current?.scrollTo((e as CustomEvent<number>).detail, { duration: 1.4 });
    window.addEventListener("cine-jump", h);
    window.addEventListener("cine-scrollto", y);
    return () => { window.removeEventListener("cine-jump", h); window.removeEventListener("cine-scrollto", y); };
  });

  if (reduced) return <StaticView />;

  return (
    <>
      {splash && <Splash onDone={() => setSplash(false)} />}
      <header className="c-bar">
        <a className="mark" href="#" onClick={(e) => { e.preventDefault(); lenis.current?.scrollTo(0, { duration: 1.6 }); }}>
          {ME.first.toLowerCase()}<i />
        </a>
        <nav aria-label="Main">
          {MENU.map((m) => <button key={m.id} onClick={() => jump(m.id)}>{m.label}</button>)}
        </nav>
        {ME.resume ? <a className="res" href={ME.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a> : <span className="res-gap" />}
        <button className={`burger${menu ? " open" : ""}`} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><i /><i /></button>
      </header>
      <div className={`c-menu${menu ? " open" : ""}`} aria-hidden={!menu}>
        {MENU.map((m) => <button key={m.id} tabIndex={menu ? 0 : -1} onClick={() => jump(m.id)}>{m.label}</button>)}
        {ME.resume && <a href={ME.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>}
        <p className="c-mono">{ME.name}</p>
      </div>
      <main>
        <Hero />
        <Door />
        <Studio />
        <Core />
        <Skills />
        <Journey />
        <Recognition />
        <Contact />
      </main>
    </>
  );
}

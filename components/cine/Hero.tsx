"use client";
import { useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ME } from "@/lib/cine";
import { pinSection } from "@/lib/cine-scroll";

const RingScene = dynamic(() => import("./RingScene"), { ssr: false });

export default function Hero() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    let cleanup = () => {};
    const ctx = gsap.context(() => {
      gsap.set(".c-hero .mask > span", { yPercent: 115 });
      gsap.set(".c-hero .fadeup", { opacity: 0, y: 24 });
      gsap.set(inner.current, { opacity: 0 });
      const intro = gsap.timeline({ paused: true })
        .to(inner.current, { opacity: 1, duration: 1, ease: "power2.out" })
        .to(".c-hero .mask > span", { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.14 }, 0.3)
        .to(".c-hero .fadeup", { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.15 }, 0.9);
      const play = () => intro.play();
      if ((window as unknown as { __cineReady?: boolean }).__cineReady) play(); else window.addEventListener("cine-ready", play, { once: true });
      cleanup = () => window.removeEventListener("cine-ready", play);
      pinSection("hero", sec.current!, inner.current!, 0);
    }, sec);
    return () => { cleanup(); ctx.revert(); };
  }, []);

  return (
    <section className="c-sec c-hero" id="hero" ref={sec}>
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="ring"><RingScene videos={ME.videos} /></div>
          <div className="shade" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`portrait${ME.portraitTransparent ? "" : " soft"}`} src={ME.portrait} alt={`${ME.name}, software engineer`} />
          <div className="left">
            <p className="c-label hi fadeup">Hi, I&apos;m {ME.first}</p>
            <h1>
              <span className="mask"><span>{ME.role[0]}</span></span>
              <span className="mask"><span><em>{ME.role[1]}</em></span></span>
            </h1>
            <a className="c-pill fadeup" href="#work" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("cine-jump", { detail: "work" })); }}>
              See my work
              <span className="ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </a>
          </div>
          <div className="quote fadeup">
            {ME.quote.map((q, i) => (i % 2 ? <b key={i}>{q}</b> : <span key={i}>{q}</span>))}
            <div className="sig">{ME.first}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

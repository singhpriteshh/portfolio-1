"use client";
import { useEffect, useState } from "react";
import { ME } from "@/lib/cine";
import Curve from "./Curve";

export default function Contact() {
  const [toast, setToast] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(ME.email); } catch { /* ignore */ }
    setToast(true); setTimeout(() => setToast(false), 1800);
  };
  return (
    <section className="c-sec c-contact" id="contact">
      <Curve fill="#07080c" />
      <div className="mid">
        <p className="c-label">Contact</p>
        <h2>Have an idea? Let&apos;s build it <em>calmly.</em></h2>
        {ME.email ? (
          <button className="c-pill" onClick={copy} data-cursor="Copy">{ME.email}<span className="ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="5" width="8" height="8" rx="1.5" /><path d="M3 10V4a1 1 0 011-1h6" /></svg></span></button>
        ) : (
          <a className="c-pill" href="/freelance#contact">Start a project<span className="ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span></a>
        )}
        <div className="links">
          <a href={ME.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={ME.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          {ME.resume && <a href={ME.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>}
        </div>
        <p className="sig">{ME.first}</p>
      </div>
      <footer className="c-mono">
        <span>© {new Date().getFullYear()} {ME.name}</span>
        <span>Local time {time}</span>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
      </footer>
      <div className={`c-toast${toast ? " on" : ""}`}>Email copied</div>
    </section>
  );
}

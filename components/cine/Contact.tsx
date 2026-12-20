"use client";
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ME } from "@/lib/cine";
import Curve from "./Curve";

const TYPES = ["Web app", "Website / store", "Mobile app", "API / backend", "AI feature", "Something else"];

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [toast, setToast] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [err, setErr] = useState("");

  useEffect(() => {
    const t = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 1900); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(ME.email); } catch { /* ignore */ }
    flash("Email copied");
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    if (!type) { setErr("Please choose what you need."); setStatus("error"); return; }
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS env vars missing: set NEXT_PUBLIC_EMAILJS_SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY and redeploy.");
      setErr("The form isn't connected yet. Please use the links below."); setStatus("error"); return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form.current, { publicKey });
      setStatus("sent"); form.current.reset(); setType(""); flash("Message sent");
    } catch (x) {
      console.error("EmailJS send failed:", (x as { text?: string })?.text ?? String(x));
      setErr("Couldn't send your message. Please try again or use the links below."); setStatus("error");
    }
  };

  return (
    <section className="c-sec c-contact" id="contact">
      <Curve fill="#07080c" />
      <div className="cc-grid">
        <div className="cc-left">
          <p className="c-label">Contact</p>
          <h2>Have an idea? Let&apos;s build it <em>calmly.</em></h2>
          <p className="cc-sub">Tell me what you want to build. I&apos;ll reply with questions, a rough plan and an estimate — no obligation.</p>
          {ME.email && (
            <button className="c-pill" onClick={copy}>{ME.email}<span className="ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="5" width="8" height="8" rx="1.5" /><path d="M3 10V4a1 1 0 011-1h6" /></svg></span></button>
          )}
          <div className="links">
            <a href={ME.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={ME.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            {ME.resume && <a href={ME.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>}
          </div>
          <p className="sig">{ME.first}</p>
        </div>

        <form className="cc-form" ref={form} onSubmit={send}>
          <label><span className="c-mono">Your name</span><input name="name" required autoComplete="name" /></label>
          <label><span className="c-mono">Your email</span><input name="email" type="email" required autoComplete="email" /></label>
          <div>
            <span className="c-mono">What do you need?</span>
            <div className="cc-chips" role="radiogroup" aria-label="Project type">
              {TYPES.map((t) => (
                <button type="button" key={t} role="radio" aria-checked={type === t} className={type === t ? "on" : ""} onClick={() => { setType(t); if (status === "error") setStatus("idle"); }}>{t}</button>
              ))}
            </div>
            <input type="hidden" name="project_type" value={type} />
          </div>
          <label><span className="c-mono">Your project</span><textarea name="message" required rows={2} placeholder="Goals, timeline, anything useful" /></label>
          <div className="cc-send">
            <button className="c-pill blue" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send project brief"}<span className="ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span></button>
            <p role="status" className="cc-status">{status === "sent" ? "Thanks — message sent!" : status === "error" ? err : ""}</p>
          </div>
        </form>
      </div>
      <footer className="c-mono">
        <span>© {new Date().getFullYear()} {ME.name}</span>
        <span>Local time {time}</span>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
      </footer>
      <div className={`c-toast${toast ? " on" : ""}`}>{toast}</div>
    </section>
  );
}

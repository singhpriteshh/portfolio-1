"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { SplitHeading } from "./Reveal";
import Magnetic from "./Magnetic";
import Select from "./Select";

const PROJECT_TYPES = ["Web application", "Website / e-commerce", "Mobile app", "API / backend", "AI feature", "Something else"];

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [type, setType] = useState("");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    if (!type) { setErrorMsg("Please choose what you need."); setStatus("error"); return; }
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS env vars missing: set NEXT_PUBLIC_EMAILJS_SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY and redeploy.");
      setErrorMsg("The form isn't connected yet. Please reach me via the links on the right.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form.current, { publicKey });
      setStatus("sent");
      form.current.reset();
      setType("");
    } catch (err) {
      const detail = (err as { text?: string })?.text ?? String(err);
      console.error("EmailJS send failed:", detail);
      setErrorMsg("Couldn't send your message. Please try again or contact me via the links on the right.");
      setStatus("error");
    }
  };

  const input = "w-full border-b border-white/15 bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-white/25 focus:border-accent";

  return (
    <section id="contact" className="relative overflow-hidden px-5 pt-32 md:px-12">
      <SplitHeading n="06" className="text-6xl md:text-[11vw]" lines={[{ text: "Have a project" }, { text: "in mind?", dim: true }]} />

      <div className="grid gap-16 lg:grid-cols-2">
        <div className="lg:col-span-2 -mt-8 max-w-2xl text-lg text-white/55">Tell me what you want to build. I&apos;ll reply with questions, a rough plan and an estimate — no obligation.</div>
        <motion.form ref={form} onSubmit={send} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
          <input name="name" required placeholder="Your name" className={input} />
          <input name="email" required type="email" placeholder="Your email" className={input} />
          <Select name="project_type" options={PROJECT_TYPES} placeholder="What do you need?" value={type} onChange={(v) => { setType(v); if (status === "error") setStatus("idle"); }} invalid={status === "error" && !type} />
          <textarea name="message" required rows={4} placeholder="Describe your project, goals and timeline" className={`${input} resize-none`} />
          <Magnetic>
            <button type="submit" disabled={status === "sending"} data-cursor="Send"
              className="rounded-full bg-accent px-10 py-5 font-bold text-black transition-transform hover:scale-105 disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send project brief"}
            </button>
          </Magnetic>
          <p role="status" className="h-5 text-sm text-white/50">
            {status === "sent" && "Thanks — message sent!"}
            {status === "error" && errorMsg}
          </p>
        </motion.form>

        <div className="space-y-2">
          {PROFILE.socials.map((s, i) => (
            <motion.a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="group flex items-center justify-between border-b border-white/10 py-6 text-3xl font-bold tracking-tight transition-colors hover:text-accent md:text-5xl">
              {s.name}
              <ArrowUpRight className="h-8 w-8 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.a>
          ))}
        </div>
      </div>

      <footer className="mt-32 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js.</p>
      </footer>
    </section>
  );
}

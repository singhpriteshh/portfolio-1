"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

type Props = { name: string; options: string[]; placeholder: string; value: string; onChange: (v: string) => void; invalid?: boolean };

/** Theme-matched dropdown (native <select> popups can't be styled). Submits via a hidden input. */
export default function Select({ name, options, placeholder, value, onChange, invalid }: Props) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const out = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", out);
    return () => document.removeEventListener("mousedown", out);
  }, []);

  const pick = (o: string) => { onChange(o); setOpen(false); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setHi((h) => (h + 1) % options.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setOpen(true); setHi((h) => (h - 1 + options.length) % options.length); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); pick(options[hi]); }
  };

  return (
    <div ref={root} className="relative" onKeyDown={onKey}>
      <input type="hidden" name={name} value={value} />
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between border-b py-4 text-left text-lg transition-colors ${open ? "border-accent" : invalid ? "border-red-500" : "border-white/15"} ${value ? "text-white" : "text-white/25"}`}>
        {value || placeholder}
        <ChevronDown className={`h-5 w-5 text-white/50 transition-transform ${open ? "rotate-180 text-accent" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul role="listbox" initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#141414]/95 p-2 shadow-2xl backdrop-blur-xl">
            {options.map((o, i) => (
              <li key={o} role="option" aria-selected={value === o} onMouseEnter={() => setHi(i)} onClick={() => pick(o)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-base transition-colors ${hi === i ? "bg-accent text-black" : "text-white/80"}`}>
                {o}
                {value === o && <Check className="h-4 w-4" />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

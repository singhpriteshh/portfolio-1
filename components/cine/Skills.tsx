"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILLS, type Tone } from "@/lib/cine";
import { pinSection } from "@/lib/cine-scroll";
import Curve from "./Curve";

type Ball = { x: number; y: number; vx: number; vy: number; r: number; label: string; tone: Tone; fs: number };

const PAL: Record<Tone, { a: string; b: string; text: string; edge?: string }> = {
  0: { a: "#4a4e5a", b: "#0a0b0f", text: "#ffffff" },
  1: { a: "#cfe0f8", b: "#6fa0e0", text: "#07080c" },
  2: { a: "#ffffff", b: "#dde1e8", text: "#07080c", edge: "rgba(7,8,12,.28)" },
};

export default function Skills() {
  const sec = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const active = useRef(false);
  const reset = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec.current!, start: "top 70%", end: () => `+=${window.innerHeight * 2.4}`,
        onToggle: (s) => { active.current = s.isActive; },
        onEnter: () => reset.current(),
        onEnterBack: () => {},
      });
      pinSection("skills", sec.current!, inner.current!, 1);
    }, sec);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = cv.current!; const c2 = canvas.getContext("2d")!;
    let W = 0, H = 0, dpr = 1, balls: Ball[] = [];
    let drag: { b: Ball; px: number; py: number } | null = null;
    const ptr = { x: -999, y: -999, vx: 0, vy: 0, down: false };

    const build = () => {
      const rect = canvas.getBoundingClientRect(); W = rect.width; H = rect.height; dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      const n = SKILLS.length;
      const r0 = Math.sqrt((0.4 * W * H) / (n * Math.PI)); // about half the area is balls
      const r = Math.min(r0, 74, W * 0.105);
      balls = SKILLS.map((s, i) => {
        const rr = r * (0.88 + ((i * 37) % 25) / 100);
        const fs = Math.min(rr * 0.4, (rr * 1.65) / Math.max(4, s.label.length * 0.56));
        return { x: rr + Math.random() * Math.max(1, W - rr * 2), y: -rr * 2 - Math.random() * H * 1.3, vx: 0, vy: 0, r: rr, label: s.label, tone: s.tone, fs };
      });
    };
    reset.current = () => { build(); };
    build();

    const G = 1900, REST = 0.32, STEP = 1 / 60;
    let acc = 0, last = performance.now(), raf = 0;

    const step = () => {
      for (const b of balls) {
        if (drag && drag.b === b) continue;
        b.vy += G * STEP; b.x += b.vx * STEP; b.y += b.vy * STEP;
        b.vx *= 0.9985;
        if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * REST; }
        if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * REST; }
        if (b.y + b.r > H) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * REST; b.vx *= 0.97; if (Math.abs(b.vy) < 30) b.vy = 0; }
        // cursor pushes balls aside as it moves through them
        if (!ptr.down) {
          const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), reach = b.r + 18, sp = Math.hypot(ptr.vx, ptr.vy);
          if (d < reach && sp > 20) { const nx = dx / (d || 1), ny = dy / (d || 1); b.vx += nx * Math.min(sp, 1500) * 0.22 + ptr.vx * 0.08; b.vy += ny * Math.min(sp, 1500) * 0.22 + ptr.vy * 0.08; }
        }
      }
      if (drag) { drag.b.x += (ptr.x - drag.b.x) * 0.6; drag.b.y += (ptr.y - drag.b.y) * 0.6; drag.b.vx = ptr.vx; drag.b.vy = ptr.vy; }
      for (let it = 0; it < 6; it++) {
        for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i], b = balls[j]; const dx = b.x - a.x, dy = b.y - a.y; const min = a.r + b.r; const d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = (min - d) / 2;
          const am = drag?.b === a ? 0 : 1, bm = drag?.b === b ? 0 : 1, tot = am + bm || 1;
          a.x -= nx * ov * 2 * (am / tot); a.y -= ny * ov * 2 * (am / tot); b.x += nx * ov * 2 * (bm / tot); b.y += ny * ov * 2 * (bm / tot);
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) { const j2 = (-(1 + REST) * rv) / tot; a.vx -= j2 * nx * am; a.vy -= j2 * ny * am; b.vx += j2 * nx * bm; b.vy += j2 * ny * bm; }
        }
        for (const b of balls) { if (b.y + b.r > H) b.y = H - b.r; if (b.x - b.r < 0) b.x = b.r; if (b.x + b.r > W) b.x = W - b.r; }
      }
      ptr.vx *= 0.8; ptr.vy *= 0.8;
    };

    const draw = () => {
      c2.setTransform(dpr, 0, 0, dpr, 0, 0); c2.clearRect(0, 0, W, H);
      for (const b of balls) {
        if (b.y < -b.r * 2) continue;
        const p = PAL[b.tone];
        const g = c2.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r);
        g.addColorStop(0, p.a); g.addColorStop(1, p.b);
        c2.beginPath(); c2.arc(b.x, b.y, b.r, 0, Math.PI * 2); c2.fillStyle = g; c2.fill();
        if (p.edge) { c2.strokeStyle = p.edge; c2.lineWidth = 1; c2.stroke(); }
        c2.beginPath(); c2.ellipse(b.x - b.r * 0.28, b.y - b.r * 0.5, b.r * 0.45, b.r * 0.22, -0.5, 0, Math.PI * 2); c2.fillStyle = "rgba(255,255,255,.22)"; c2.fill();
        c2.fillStyle = p.text; c2.font = `500 ${b.fs}px var(--f-sans), Inter, sans-serif`; c2.textAlign = "center"; c2.textBaseline = "middle"; c2.fillText(b.label, b.x, b.y + 1);
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!active.current) { last = now; return; }
      acc += Math.min((now - last) / 1000, 0.1); last = now;
      while (acc >= STEP) { step(); acc -= STEP; }
      draw();
    };
    raf = requestAnimationFrame(loop);

    const pos = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
    const onMove = (e: PointerEvent) => { const [x, y] = pos(e); ptr.vx = (x - ptr.x) * 60; ptr.vy = (y - ptr.y) * 60; if (ptr.x < -900) { ptr.vx = 0; ptr.vy = 0; } ptr.x = x; ptr.y = y; if (drag) canvas.style.cursor = "grabbing"; };
    const onDown = (e: PointerEvent) => {
      const [x, y] = pos(e); ptr.x = x; ptr.y = y; ptr.down = true;
      const hit = [...balls].reverse().find((b) => Math.hypot(b.x - x, b.y - y) <= b.r);
      if (hit) { drag = { b: hit, px: x, py: y }; canvas.setPointerCapture(e.pointerId); }
    };
    const onUp = () => { ptr.down = false; if (drag) { drag.b.vx = Math.max(-2200, Math.min(2200, ptr.vx)); drag.b.vy = Math.max(-2200, Math.min(2200, ptr.vy)); drag = null; canvas.style.cursor = "grab"; } };
    const onLeave = () => { ptr.x = -999; ptr.y = -999; };
    canvas.addEventListener("pointermove", onMove); canvas.addEventListener("pointerdown", onDown); window.addEventListener("pointerup", onUp); canvas.addEventListener("pointerleave", onLeave);
    const onResize = () => build();
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerdown", onDown); window.removeEventListener("pointerup", onUp); canvas.removeEventListener("pointerleave", onLeave); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <section className="c-sec c-skills" id="skills" ref={sec}>
      <Curve fill="#ffffff" />
      <div className="c-inner" ref={inner}>
        <div className="c-scale">
          <div className="headline">
            <p className="c-label">Skills</p>
            <h2>The stack, in your hands</h2>
            <div className="legend c-mono"><span><i className="t0" />Back end & data</span><span><i className="t1" />Front end</span><span><i className="t2" />Tools & cloud</span></div>
          </div>
          <p className="hint c-mono">Push them around,<br />or pick one up</p>
          <canvas ref={cv} aria-label="Skills as physics balls you can push and throw" />
        </div>
      </div>
    </section>
  );
}

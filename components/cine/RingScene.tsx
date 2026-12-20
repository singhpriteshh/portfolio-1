"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Procedural "work screen" used until real screen recordings are provided. */
function drawScreen(ctx: CanvasRenderingContext2D, w: number, h: number, i: number, t: number) {
  const hue = [214, 208, 220, 200, 226, 212, 204, 218][i % 8];
  ctx.fillStyle = `hsl(${hue} 30% 9%)`;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,.06)";
  ctx.fillRect(0, 0, w, 26);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, k) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(16 + k * 16, 13, 4, 0, 7); ctx.fill(); });
  const kind = i % 4;
  if (kind === 0) { // code
    for (let r = 0; r < 12; r++) {
      const len = 60 + ((r * 53 + i * 31) % 220);
      ctx.fillStyle = r % 3 === 0 ? "rgba(132,175,229,.55)" : "rgba(255,255,255,.18)";
      ctx.fillRect(28 + (r % 4 === 1 ? 24 : 0), 48 + r * 22, len, 8);
    }
    ctx.fillStyle = "rgba(132,175,229,.9)"; if (Math.floor(t * 2) % 2) ctx.fillRect(40, 48 + ((Math.floor(t) + i) % 12) * 22, 3, 12);
  } else if (kind === 1) { // chart
    for (let b = 0; b < 12; b++) {
      const bh = 40 + (Math.sin(t * 1.2 + b + i) * 0.5 + 0.5) * (h - 150);
      ctx.fillStyle = b % 3 ? "rgba(132,175,229,.7)" : "rgba(255,255,255,.35)";
      ctx.fillRect(40 + b * ((w - 80) / 12), h - 40 - bh, (w - 80) / 12 - 10, bh);
    }
  } else if (kind === 2) { // cards
    for (let c = 0; c < 6; c++) {
      ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(30 + (c % 3) * ((w - 60) / 3), 50 + Math.floor(c / 3) * (h / 2 - 30), (w - 60) / 3 - 14, h / 2 - 50);
      ctx.fillStyle = "rgba(132,175,229,.5)"; ctx.fillRect(40 + (c % 3) * ((w - 60) / 3), 62 + Math.floor(c / 3) * (h / 2 - 30), 60, 8);
    }
  } else { // chat
    for (let m = 0; m < 5; m++) {
      const right = m % 2;
      ctx.fillStyle = right ? "rgba(132,175,229,.6)" : "rgba(255,255,255,.14)";
      ctx.fillRect(right ? w - 40 - 200 : 40, 50 + m * 44, 200, 28);
    }
  }
  const sy = ((t * 60 + i * 40) % (h + 40)) - 20;
  ctx.fillStyle = "rgba(143,186,240,.10)"; ctx.fillRect(0, sy, w, 18);
}

export default function RingScene({ videos }: { videos: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let w = el.clientWidth, h = el.clientHeight;
    const small = w < 760;
    const N = small ? 5 : 8;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: "high-performance" });
    } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1 : 1.5));
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(64, w / h, 0.1, 100);
    cam.position.set(0, 0.2, 0);
    const group = new THREE.Group();
    scene.add(group);

    const R = 11, H = 6.4, span = ((Math.PI * 2) / N) * 0.8;
    const items: { ctx?: CanvasRenderingContext2D; tex: THREE.Texture; i: number; video?: HTMLVideoElement }[] = [];
    for (let i = 0; i < N; i++) {
      let tex: THREE.Texture; let ctx: CanvasRenderingContext2D | undefined; let video: HTMLVideoElement | undefined;
      if (videos.length) {
        video = document.createElement("video");
        video.src = videos[i % videos.length]; video.muted = true; video.loop = true; video.playsInline = true; video.playbackRate = 1.35; video.crossOrigin = "anonymous";
        video.play().catch(() => {});
        tex = new THREE.VideoTexture(video);
      } else {
        const c = document.createElement("canvas"); c.width = small ? 384 : 640; c.height = small ? 216 : 360;
        ctx = c.getContext("2d")!; drawScreen(ctx, c.width, c.height, i, 0);
        tex = new THREE.CanvasTexture(c);
      }
      tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = -1; tex.offset.x = 1;
      const centre = Math.PI + (i / N) * Math.PI * 2;
      const geo = new THREE.CylinderGeometry(R, R, H, 28, 1, true, centre - span / 2, span);
      const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, color: 0xc4c8d2 });
      group.add(new THREE.Mesh(geo, mat));
      items.push({ ctx, tex, i, video });
    }

    let visible = true, raf = 0, last = performance.now(), frame = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      items.forEach((it) => it.video && (visible ? it.video.play().catch(() => {}) : it.video.pause()));
    });
    io.observe(el);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05); last = now; frame++;
      group.rotation.y += dt * 0.07;
      if (frame % 4 === 0) items.forEach((it) => { if (it.ctx) { drawScreen(it.ctx, it.ctx.canvas.width, it.ctx.canvas.height, it.i, now / 1000); it.tex.needsUpdate = true; } });
      renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => { w = el.clientWidth; h = el.clientHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", onResize);
      group.children.forEach((m) => { const mesh = m as THREE.Mesh; mesh.geometry.dispose(); (mesh.material as THREE.Material).dispose(); });
      items.forEach((it) => { it.tex.dispose(); it.video?.pause(); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [videos]);

  return <div ref={ref} style={{ position: "absolute", inset: 0 }} />;
}

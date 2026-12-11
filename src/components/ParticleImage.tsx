"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; colors: string[]; className?: string };

type Dot = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; c: number; r: number; p: number };

// Draws an image as coloured dots. Dots fly in when visible, flee the pointer and drift back home.
export const ParticleImage = ({ src, colors, className }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let dots: Dot[] = [];
    let raf = 0;
    let visible = false;
    let w = 0;
    let h = 0;
    const pointer = { x: -9999, y: -9999 };
    const img = new Image();

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (!w || !h || !img.complete) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Sample the image on an off-screen canvas sized to fit the visible area.
      const size = Math.min(w * 0.9, h * 0.95);
      const off = document.createElement("canvas");
      off.width = off.height = Math.round(size);
      const o = off.getContext("2d")!;
      o.drawImage(img, 0, 0, off.width, off.height);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(3, Math.round(size / (mobile ? 70 : 110)));
      const ox = (w - size) / 2;
      const oy = (h - size) / 2;
      dots = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] < 128) continue;
          const hx = ox + x;
          const hy = oy + y;
          dots.push({
            hx, hy,
            x: reduce ? hx : Math.random() * w,
            y: reduce ? hy : Math.random() * h,
            vx: 0, vy: 0,
            c: Math.floor(((x / off.width) * 0.8 + Math.random() * 0.2) * colors.length) % colors.length,
            r: step * (0.28 + Math.random() * 0.18),
            p: Math.random() * Math.PI * 2,
          });
        }
      }
      draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        ctx.globalAlpha = reduce ? 0.9 : 0.55 + 0.45 * Math.sin(t / 700 + d.p);
        ctx.fillStyle = colors[d.c];
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (t: number) => {
      const radius = mobile ? 60 : 90;
      for (const d of dots) {
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 0) {
          const f = (1 - dist / radius) * 6;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.hx - d.x) * 0.04;
        d.vy += (d.hy - d.y) * 0.04;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
      }
      draw(t);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const start = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(tick); };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const leave = () => { pointer.x = pointer.y = -9999; };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    const ro = new ResizeObserver(build);
    img.onload = () => { build(); start(); };
    img.src = src;
    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [src, colors]);

  return <canvas ref={ref} className={className} />;
};

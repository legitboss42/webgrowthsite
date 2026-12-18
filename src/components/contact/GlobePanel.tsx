"use client";

import { useEffect, useRef } from "react";

/* Code-drawn 2D canvas dot-matrix globe (no three.js, per the lightweight
   stack rule), ported from the approved comp: 400 golden-angle dots, gold
   dots over the Lagos-to-London hub region, lifted arc with a traveling
   pulse, pointer drag to rotate, slow auto-rotation when motion is allowed.
   Reduced motion renders one static frame and still allows dragging. */

type Vec = { x: number; y: number; z: number };

export default function GlobePanel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* Dot matrix */
    const dots: Array<Vec & { isHubRegion: boolean }> = [];
    const N = 400;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      const lat = Math.asin(y) * (180 / Math.PI);
      const lon = Math.atan2(z, x) * (180 / Math.PI);
      const isHubRegion = lat > -32 && lat < 60 && lon > -18 && lon < 45;
      dots.push({ x, y, z, isHubRegion });
    }

    const latLonToVec = (latDeg: number, lonDeg: number): Vec => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180;
      return {
        x: Math.cos(lat) * Math.cos(lon),
        y: Math.sin(lat),
        z: Math.cos(lat) * Math.sin(lon),
      };
    };
    const lagos = latLonToVec(6.5244, 3.3792);
    const london = latLonToVec(51.5074, -0.1278);

    /* Lifted Lagos-to-London arc */
    const arcPts: Vec[] = [];
    const steps = 36;
    for (let i = 0; i <= steps; i += 1) {
      const f = i / steps;
      const x = lagos.x * (1 - f) + london.x * f;
      const y = lagos.y * (1 - f) + london.y * f;
      const z = lagos.z * (1 - f) + london.z * f;
      const len = Math.sqrt(x * x + y * y + z * z) || 1;
      const lift = 1 + Math.sin(f * Math.PI) * 0.22;
      arcPts.push({ x: (x / len) * lift, y: (y / len) * lift, z: (z / len) * lift });
    }

    let rotY = -1.45;
    let rotX = 0.42;
    let t = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let raf = 0;
    let disposed = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
    };

    const project = (pt: Vec, cx: number, cy: number, R: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;
      return { sx: cx + x1 * R, sy: cy - y2 * R, z: z2 };
    };

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.42;
      ctx.clearRect(0, 0, w, h);

      const halo = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.18);
      halo.addColorStop(0, "rgba(19, 46, 77, 0.42)");
      halo.addColorStop(0.65, "rgba(184, 155, 98, 0.12)");
      halo.addColorStop(1, "rgba(5, 7, 10, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#070B12";
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(184, 155, 98, 0.25)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      for (let i = 0; i < dots.length; i += 1) {
        const p = project(dots[i], cx, cy, R);
        if (p.z < -0.15) continue;
        const alpha = Math.max(0.12, (p.z + 0.15) / 1.15);
        ctx.fillStyle = dots[i].isHubRegion
          ? `rgba(222, 196, 142, ${(alpha * 0.85).toFixed(2)})`
          : `rgba(169, 180, 198, ${(alpha * 0.35).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dots[i].isHubRegion ? 1.8 : 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      let started = false;
      for (let i = 0; i < arcPts.length; i += 1) {
        const p = project(arcPts[i], cx, cy, R);
        if (p.z > -0.2) {
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        }
      }
      ctx.strokeStyle = "rgba(222, 196, 142, 0.72)";
      ctx.lineWidth = 2;
      ctx.stroke();

      if (!reduced) {
        const pulseIdx = Math.floor((t * 14) % steps);
        const pulseP = project(arcPts[pulseIdx], cx, cy, R);
        if (pulseP.z > -0.2) {
          ctx.fillStyle = "#F4F6F9";
          ctx.beginPath();
          ctx.arc(pulseP.sx, pulseP.sy, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const markers: Array<{ pt: Vec; label: string }> = [
        { pt: lagos, label: "Lagos, NG" },
        { pt: london, label: "London, UK" },
      ];
      markers.forEach((marker) => {
        const p = project(marker.pt, cx, cy, R);
        if (p.z > -0.1) {
          const pulseR = reduced ? 6 : 5 + ((Math.sin(t * 2.5) + 1) * 4);
          ctx.strokeStyle = "rgba(222, 196, 142, 0.65)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, pulseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#F4F6F9";
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillStyle = "#F4F6F9";
          ctx.fillText(marker.label, p.sx + 9, p.sy + 4);
        }
      });
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      rotY += (event.clientX - lastX) * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + (event.clientY - lastY) * 0.008));
      lastX = event.clientX;
      lastY = event.clientY;
      if (reduced) render();
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onResize = () => {
      resize();
      if (reduced) render();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("resize", onResize);

    resize();
    if (reduced) {
      render();
    } else {
      const loop = () => {
        if (disposed) return;
        if (!dragging) {
          rotY += 0.0032;
          t += 0.025;
        }
        render();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Rotating dot-matrix globe showing the Web Growth connection between Lagos, Nigeria and London, United Kingdom"
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
}
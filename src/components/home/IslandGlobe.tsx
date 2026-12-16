"use client";

import { useEffect } from "react";

/* Section 9 island: interactive 3D dot matrix globe, ported from mockup
   01's "MAGIC UI INTERACTIVE 3D DOT-MATRIX GLOBE" block. Canvas 2D with a
   Fibonacci sphere dot field, an animated Lagos to London great circle arc,
   pulsing beacons, and drag to rotate. Reduced motion keeps the field
   static (no auto spin or pulse) while drag still works. */

export default function IslandGlobe() {
  useEffect(() => {
    const canvas = document.getElementById("globe-canvas") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionOn = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fibonacci sphere dot distribution.
    const dots: { x: number; y: number; z: number; isHubRegion: boolean }[] = [];
    const N = 420;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      const lat = Math.asin(y) * (180 / Math.PI);
      const lon = Math.atan2(z, x) * (180 / Math.PI);
      // Highlight the rough Africa/Europe/UK corridor in antique gold.
      const isHubRegion = lat > -32 && lat < 60 && lon > -18 && lon < 45;
      dots.push({ x, y, z, isHubRegion });
    }

    const latLonToVec = (latDeg: number, lonDeg: number) => {
      const lat = latDeg * (Math.PI / 180);
      const lon = lonDeg * (Math.PI / 180);
      return {
        x: Math.cos(lat) * Math.cos(lon),
        y: Math.sin(lat),
        z: Math.cos(lat) * Math.sin(lon),
      };
    };

    const lagos = latLonToVec(6.5244, 3.3792);
    const london = latLonToVec(51.5074, -0.1278);

    // Precompute the 3D great circle arc points between Lagos and London.
    const arcPts: { x: number; y: number; z: number }[] = [];
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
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
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
      if (!motionOn) render();
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
      render();
    };
    window.addEventListener("resize", resize);

    const project = (pt: { x: number; y: number; z: number }, cx: number, cy: number, R: number) => {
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

    let t = 0;
    let rafId = 0;

    function render() {
      const w = canvas!.width;
      const h = canvas!.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.42;

      ctx!.clearRect(0, 0, w, h);

      // Obsidian plus deep navy sphere atmospheric halo.
      const halo = ctx!.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.18);
      halo.addColorStop(0, "rgba(19, 46, 77, 0.42)");
      halo.addColorStop(0.65, "rgba(184, 155, 98, 0.12)");
      halo.addColorStop(1, "rgba(5, 7, 10, 0)");
      ctx!.fillStyle = halo;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx!.fill();

      // Dark sphere core.
      ctx!.fillStyle = "#070B12";
      ctx!.beginPath();
      ctx!.arc(cx, cy, R, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.strokeStyle = "rgba(184, 155, 98, 0.25)";
      ctx!.lineWidth = 1.2;
      ctx!.stroke();

      // Dot field.
      for (let i = 0; i < dots.length; i++) {
        const p = project(dots[i], cx, cy, R);
        if (p.z < -0.15) continue;
        const alpha = Math.max(0.12, (p.z + 0.15) / 1.15);
        ctx!.fillStyle = dots[i].isHubRegion
          ? `rgba(222, 196, 142, ${(alpha * 0.85).toFixed(2)})`
          : `rgba(169, 180, 198, ${(alpha * 0.35).toFixed(2)})`;
        ctx!.beginPath();
        ctx!.arc(p.sx, p.sy, dots[i].isHubRegion ? 1.8 : 1.3, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Animated 3D great circle golden arc (Lagos to London).
      ctx!.beginPath();
      let started = false;
      for (let i = 0; i < arcPts.length; i++) {
        const p = project(arcPts[i], cx, cy, R);
        if (p.z > -0.2) {
          if (!started) {
            ctx!.moveTo(p.sx, p.sy);
            started = true;
          } else {
            ctx!.lineTo(p.sx, p.sy);
          }
        }
      }
      ctx!.strokeStyle = "rgba(222, 196, 142, 0.72)";
      ctx!.lineWidth = 2;
      ctx!.stroke();

      // Traveling gold pulse packet along the arc.
      const pulseIdx = Math.floor((t * 14) % steps);
      const pulseP = project(arcPts[pulseIdx], cx, cy, R);
      if (pulseP.z > -0.2) {
        ctx!.fillStyle = "#F1DFB6";
        ctx!.beginPath();
        ctx!.arc(pulseP.sx, pulseP.sy, 3.6, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Pulsing beacon markers for Lagos and London.
      [
        { pt: lagos, label: "Lagos, NG" },
        { pt: london, label: "London, UK" },
      ].forEach((m) => {
        const p = project(m.pt, cx, cy, R);
        if (p.z > -0.1) {
          const pulseR = 5 + (Math.sin(t * 2.5) + 1) * 4;
          ctx!.strokeStyle = "rgba(222, 196, 142, 0.65)";
          ctx!.lineWidth = 1.4;
          ctx!.beginPath();
          ctx!.arc(p.sx, p.sy, pulseR, 0, Math.PI * 2);
          ctx!.stroke();

          ctx!.fillStyle = "#F1DFB6";
          ctx!.beginPath();
          ctx!.arc(p.sx, p.sy, 3.5, 0, Math.PI * 2);
          ctx!.fill();

          ctx!.font = '600 11px "JetBrains Mono", monospace';
          ctx!.fillStyle = "#F4F6F9";
          ctx!.fillText(m.label, p.sx + 9, p.sy + 4);
        }
      });
    }

    function loop() {
      if (motionOn && !dragging) {
        rotY += 0.0032;
        t += 0.025;
      }
      render();
      rafId = requestAnimationFrame(loop);
    }

    resize();
    if (motionOn) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return null;
}
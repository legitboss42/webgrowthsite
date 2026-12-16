"use client";

import { useEffect, useRef } from "react";

const VERTEX = `#version 300 es
precision highp float;
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/* Slow navy and antique gold silk drifting over the obsidian ground,
   with a fine grain so large flat areas never band. */
const FRAGMENT = `#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uRes;
uniform float uTime;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = uv * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime * 0.03;

  vec3 base = mix(vec3(0.020, 0.027, 0.039), vec3(0.039, 0.058, 0.094), uv.y * 0.6 + 0.15);

  float silkA = fbm(p * 1.6 + vec2(t, -t * 0.6));
  float silkB = fbm(p * 2.3 + vec2(-t * 0.7, t * 0.4) + silkA);

  float bandA = smoothstep(0.55, 0.95, silkA) * smoothstep(0.9, 0.15, abs(uv.y - 0.28));
  float bandB = smoothstep(0.62, 0.98, silkB) * smoothstep(1.0, 0.35, abs(uv.y - 0.68));

  vec3 navy = vec3(0.075, 0.180, 0.302);
  vec3 gold = vec3(0.722, 0.608, 0.384);

  vec3 col = base;
  col = mix(col, navy, bandA * 0.34);
  col = mix(col, gold, bandB * 0.10);

  float glow = smoothstep(0.85, 0.0, length(p - vec2(0.5, 0.82)));
  col += gold * glow * 0.035;

  float grain = (hash(gl_FragCoord.xy + floor(uTime * 8.0)) - 0.5) * 0.02;
  col += grain;

  outColor = vec4(col, 1.0);
}`;

function createShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let gl: WebGL2RenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let raf = 0;
    let running = false;
    const start = performance.now();

    const setup = () => {
      gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false });
      if (!gl) return false;

      const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX);
      const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      if (!vs || !fs) return false;

      program = gl.createProgram();
      if (!program) return false;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;

      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(program, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.useProgram(program);
      uRes = gl.getUniformLocation(program, "uRes");
      uTime = gl.getUniformLocation(program, "uTime");
      return true;
    };

    const resize = () => {
      if (!gl) return;
      const scale = 0.5;
      const width = Math.max(2, Math.floor(canvas.clientWidth * scale));
      const height = Math.max(2, Math.floor(canvas.clientHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const draw = (time: number) => {
      if (!gl || !program) return;
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      if (!running) return;
      draw((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const setRunning = (shouldRun: boolean) => {
      if (shouldRun === running) return;
      running = shouldRun;
      cancelAnimationFrame(raf);
      if (shouldRun) {
        raf = requestAnimationFrame(loop);
      }
    };

    const applyMotionPreference = () => {
      if (reduceQuery.matches) {
        setRunning(false);
        draw(12);
      } else {
        setRunning(!document.hidden);
      }
    };

    if (!setup()) {
      canvas.style.background =
        "radial-gradient(120% 90% at 50% 10%, rgba(19,46,77,0.55), rgba(5,7,10,1) 60%)";
      return;
    }

    applyMotionPreference();
    const onVisibility = () => applyMotionPreference();
    const onMotionChange = () => applyMotionPreference();
    document.addEventListener("visibilitychange", onVisibility);
    reduceQuery.addEventListener("change", onMotionChange);
    window.addEventListener("resize", resize);

    return () => {
      setRunning(false);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="wg-ambient" ref={canvasRef} aria-hidden="true" />;
}
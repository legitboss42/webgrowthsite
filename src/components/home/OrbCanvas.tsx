"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type OrbCanvasHandle = {
  pulse: (amount?: number) => void;
};

const VERTEX = "attribute vec2 p; void main(){ gl_Position = vec4(p,0.0,1.0); }";

/* Gold and navy fluid orb, ported from the approved comp: a noise-swirled
   sphere with a gold fresnel rim and a specular glint. Pulses when a new
   workflow takes over the console. */
const FRAGMENT = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_pulse;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x), f.y);
}
void main(){
  vec2 uv = (gl_FragCoord.xy / u_res.xy) * 2.0 - 1.0;
  float r = length(uv);
  if(r > 0.96){ gl_FragColor = vec4(0.02, 0.027, 0.039, 1.0); return; }
  float z = sqrt(max(0.0, 1.0 - r*r));
  vec3 n = normalize(vec3(uv, z));
  float t = u_time * 0.9;
  float swirl = noise(n.xy * 3.4 + vec2(t*0.5, -t*0.35)) + 0.5 * noise(n.yz * 5.2 - t*0.4);
  float fresnel = pow(1.0 - max(dot(n, vec3(0.0,0.0,1.0)), 0.0), 2.4);
  vec3 navy = vec3(0.075, 0.180, 0.302);
  vec3 gold = vec3(0.722, 0.608, 0.384);
  vec3 goldHi = vec3(0.945, 0.875, 0.714);
  vec3 col = mix(vec3(0.03,0.06,0.11), navy, smoothstep(0.3, 1.2, swirl));
  col += gold * smoothstep(0.85, 1.4, swirl) * 0.8;
  col += mix(gold, goldHi, 0.65) * fresnel * (1.25 + u_pulse * 0.8);
  float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.55, 0.7))), 0.0), 18.0);
  col += goldHi * spec * 0.75;
  gl_FragColor = vec4(col, 1.0);
}
`;

const OrbCanvas = forwardRef<OrbCanvasHandle>(function OrbCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulseRef = useRef(0);
  const timeRef = useRef(0);
  const motionRef = useRef(true);

  useImperativeHandle(ref, () => ({
    pulse: (amount = 1) => {
      pulseRef.current = amount;
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionRef.current = !reduceQuery.matches;

    let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      gl =
        (canvas.getContext("webgl2", { alpha: true, antialias: true }) as WebGL2RenderingContext | null) ||
        (canvas.getContext("webgl", { alpha: true, antialias: true }) as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = 96 * dpr;
    canvas.height = 96 * dpr;

    if (!gl) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const gradient = ctx.createRadialGradient(
        canvas.width * 0.35,
        canvas.height * 0.3,
        4,
        canvas.width * 0.5,
        canvas.height * 0.5,
        canvas.width * 0.5,
      );
      gradient.addColorStop(0, "#DEC48E");
      gradient.addColorStop(0.5, "#132E4D");
      gradient.addColorStop(1, "#05070A");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const context = gl;
    const compile = (type: number, source: string) => {
      const shader = context.createShader(type);
      if (!shader) return null;
      context.shaderSource(shader, source);
      context.compileShader(shader);
      return shader;
    };

    const vs = compile(context.VERTEX_SHADER, VERTEX);
    const fs = compile(context.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) return;

    const program = context.createProgram();
    if (!program) return;
    context.attachShader(program, vs);
    context.attachShader(program, fs);
    context.linkProgram(program);
    context.useProgram(program);

    const buffer = context.createBuffer();
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(
      context.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      context.STATIC_DRAW,
    );
    const loc = context.getAttribLocation(program, "p");
    context.enableVertexAttribArray(loc);
    context.vertexAttribPointer(loc, 2, context.FLOAT, false, 0, 0);

    const uRes = context.getUniformLocation(program, "u_res");
    const uTime = context.getUniformLocation(program, "u_time");
    const uPulse = context.getUniformLocation(program, "u_pulse");
    context.viewport(0, 0, canvas.width, canvas.height);

    let raf = 0;
    let last = performance.now();

    const draw = () => {
      context.uniform2f(uRes, canvas.width, canvas.height);
      context.uniform1f(uTime, timeRef.current);
      context.uniform1f(uPulse, pulseRef.current);
      context.drawArrays(context.TRIANGLES, 0, 6);
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (motionRef.current) timeRef.current += dt;
      pulseRef.current *= 0.94;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const setMotion = () => {
      motionRef.current = !reduceQuery.matches;
      if (reduceQuery.matches) {
        cancelAnimationFrame(raf);
        pulseRef.current = 0;
        draw();
      } else {
        cancelAnimationFrame(raf);
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    setMotion();
    const onMotionChange = () => setMotion();
    reduceQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      reduceQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />;
});

export default OrbCanvas;
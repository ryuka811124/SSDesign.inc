"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import figure from "../../../public/images/hero/hero-presenter.png";

/**
 * The presenter, gently alive: she breathes, her head and hand drift, and she blinks.
 * A WebGL shader bends the photograph; distances below are pixels of the 1140 x 941 source.
 * The plain image stays in place whenever motion is reduced or WebGL is missing.
 */
const vertex = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;

const fragment = `precision highp float;
varying vec2 v;
uniform sampler2D img;
uniform float breath,head,hand,sway,lid;
const vec2 S=vec2(1140.,941.);

// Lowers an upper eyelid from line to bottom. The lashes keep their shape; the skin above stretches.
vec2 blink(vec2 q,float line,float bottom,float r){
  if(r<=0.||lid<=0.)return q;
  float lash=line-5.*r, skin=lash-8.*r;
  float edge=line+max(bottom-line,0.)*lid, edgeLash=edge-5.*r;
  if(q.y<=skin||q.y>=edge)return q;
  q.y=q.y>edgeLash?q.y-edge+line:skin+(q.y-skin)*(lash-skin)/max(edgeLash-skin,.01);
  return q;
}
// The lid curves are traced from the photograph.
vec2 leftEye(vec2 q){
  float t=clamp((q.x-376.)/54.,0.,1.), arc=t*sqrt(1.-t), base=205.+.296*(q.x-376.);
  return blink(q,base-50.*arc+2.5,base+10.*t*(1.-t)+.5,arc/.385);
}
vec2 rightEye(vec2 q){
  float u=(q.x-497.7)/21., arc=max(1.-u*u,0.), base=232.5+.07*(q.x-497.7);
  return blink(q,base-14.*arc+1.,base+6.*arc,sqrt(arc));
}

void main(){
  vec2 q=v*S;
  // Inhale: chest widens, shoulders and everything above them rise.
  float rise=1.-smoothstep(470.,935.,q.y);
  float chest=exp(-pow((q.y-640.)/150.,2.))*(1.-smoothstep(230.,420.,abs(q.x-440.)));
  vec2 s=q;
  s.y+=breath*7.*rise;
  s.x-=breath*.013*(q.x-440.)*chest;
  // Head turns a little about the neck.
  float h=(1.-smoothstep(370.,480.,q.y))*(1.-smoothstep(620.,760.,q.x));
  vec2 n=q-vec2(365.,450.);
  s+=vec2(n.y,-n.x)*head*h;
  // Hair ends lag behind.
  float hair=smoothstep(250.,430.,q.y)*(1.-smoothstep(440.,480.,q.y))*(1.-smoothstep(600.,680.,q.x))*smoothstep(95.,150.,abs(q.x-395.));
  s.x+=sway*2.2*hair;
  // The presenting forearm floats from the elbow.
  float arm=smoothstep(690.,850.,q.x);
  vec2 e=q-vec2(745.,900.);
  s+=vec2(e.y,-e.x)*hand*arm;
  s=rightEye(leftEye(s));
  gl_FragColor=texture2D(img,s/S);
}`;

function setup(canvas: HTMLCanvasElement, source: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  const at = Object.fromEntries(["breath", "head", "hand", "sway", "lid"].map((k) => [k, gl.getUniformLocation(program, k)]));
  return { gl, at };
}

/** 0 to 1 over one breath: a shorter inhale, a longer exhale, a brief rest. */
function breathing(t: number) {
  const x = (t % 4.6) / 4.6;
  const ease = (k: number) => (1 - Math.cos(Math.PI * k)) / 2;
  return x < 0.4 ? ease(x / 0.4) : x < 0.9 ? 1 - ease((x - 0.4) / 0.5) : 0;
}

/** Eyelid closure 0 to 1. Uneven intervals keep it from looking mechanical. */
const blinks = [2.4, 6.3, 11.2, 11.65, 16.8];
function blinking(t: number) {
  const x = t % 19;
  for (const b of blinks) {
    const k = (x - b) / 0.2;
    if (k > 0 && k < 1) return Math.min(1, Math.sin(Math.PI * k) * 1.25);
  }
  return 0;
}

export function LivingFigure() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const image = el?.querySelector("img");
    const canvas = el?.querySelector("canvas");
    if (!el || !image || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    let stage: ReturnType<typeof setup> = null;
    let last = 0;
    let clock = 0;

    const draw = (now: number) => {
      frame = visible ? requestAnimationFrame(draw) : 0;
      const passed = now - last;
      if (passed < 30 || !stage) return;
      last = now;
      // The pause button in the first view stops her together with the video.
      if (document.documentElement.dataset.motion === "off") return;
      clock += Math.min(passed, 100) / 1000;
      const { gl, at } = stage;
      const w = Math.min(1140, Math.round(el.clientWidth * Math.min(window.devicePixelRatio, 1.5)));
      const h = Math.round((w * 941) / 1140);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform1f(at.breath, breathing(clock));
      gl.uniform1f(at.head, 0.007 * Math.sin(clock * 0.62) + 0.004 * Math.sin(clock * 1.07));
      gl.uniform1f(at.hand, 0.012 * Math.sin(clock * 0.85));
      gl.uniform1f(at.sway, Math.sin(clock * 0.62));
      gl.uniform1f(at.lid, blinking(clock));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      canvas.style.opacity = "1";
      image.style.opacity = "0";
    };

    const lost = (event: Event) => {
      event.preventDefault();
      visible = false;
      stage = null;
      canvas.style.opacity = "0";
      image.style.opacity = "1";
    };
    canvas.addEventListener("webglcontextlost", lost);

    const io = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      if (!stage) {
        await image.decode().catch(() => {});
        if (!stage && image.naturalWidth) stage = setup(canvas, image);
      }
      if (stage && visible && !frame) frame = requestAnimationFrame(draw);
    });
    io.observe(el);

    return () => {
      visible = false;
      io.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", lost);
      image.style.opacity = "";
    };
  }, []);

  return (
    <div ref={box} className="relative aspect-[1140/941] h-full">
      <Image
        src={figure}
        alt="ノートパソコンを抱え、手のひらでサービスを紹介する女性"
        loading="eager"
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="size-full max-w-none"
      />
      <canvas aria-hidden className="absolute inset-0 size-full opacity-0" />
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import figure from "../../../public/images/hero/hero-presenter.png";

/**
 * The presenter, gently alive: she breathes, shifts her weight, and her head, hair and hand follow.
 * A WebGL shader bends the photograph; distances below are pixels of the 1140 x 941 source.
 * The canvas is larger than the image by "room", so she can move without being cut off.
 * The plain image stays in place whenever motion is reduced or WebGL is missing.
 */
const size = { w: 1140, h: 941 };
const room = { x: 60, y: 50 };

const vertex = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;

const fragment = `precision highp float;
varying vec2 v;
uniform sampler2D img;
uniform float breath,lean,head,nod,hand,sway;
const vec2 S=vec2(${size.w}.,${size.h}.), R=vec2(${room.x}.,${room.y}.);

void main(){
  vec2 q=v*(S+vec2(2.*R.x,R.y))-R;
  vec2 s=q;
  // Weight shifts from foot to foot: the higher up, the further she sways.
  float up=clamp((941.-q.y)/941.,0.,1.1);
  s.x-=lean*17.*up*(.5+.5*up);
  // Inhale: chest widens, shoulders and everything above them rise.
  float rise=1.-smoothstep(430.,935.,q.y);
  float chest=exp(-pow((q.y-640.)/160.,2.))*(1.-smoothstep(230.,440.,abs(q.x-440.)));
  s.y+=breath*13.*rise;
  s.x-=breath*.026*(q.x-440.)*chest;
  // Head tilts about the neck and nods slightly.
  float h=(1.-smoothstep(350.,490.,q.y))*(1.-smoothstep(620.,760.,q.x));
  vec2 n=q-vec2(365.,450.);
  s+=vec2(n.y,-n.x)*head*h;
  s.y-=nod*4.*h;
  // Hair ends lag behind.
  float hair=smoothstep(230.,420.,q.y)*(1.-smoothstep(435.,485.,q.y))*(1.-smoothstep(600.,680.,q.x))*smoothstep(90.,160.,abs(q.x-395.));
  s.x+=sway*5.*hair;
  // The presenting forearm floats from the elbow.
  float arm=smoothstep(680.,870.,q.x);
  vec2 e=q-vec2(745.,900.);
  s+=vec2(e.y,-e.x)*hand*arm;
  gl_FragColor=(s.x<0.||s.x>S.x||s.y<0.)?vec4(0.):texture2D(img,s/S);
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
  const at = Object.fromEntries(["breath", "lean", "head", "nod", "hand", "sway"].map((k) => [k, gl.getUniformLocation(program, k)]));
  return { gl, at };
}

/** 0 to 1 over one breath: a shorter inhale, a longer exhale, a brief rest. */
function breathing(t: number) {
  const x = (t % 4.2) / 4.2;
  const ease = (k: number) => (1 - Math.cos(Math.PI * k)) / 2;
  return x < 0.4 ? ease(x / 0.4) : x < 0.9 ? 1 - ease((x - 0.4) / 0.5) : 0;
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
      clock += Math.min(passed, 250) / 1000;
      const { gl, at } = stage;
      const w = Math.min(size.w + 2 * room.x, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 1.5)));
      const h = Math.round((w * (size.h + room.y)) / (size.w + 2 * room.x));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      // Movement grows from the still photograph, so the hand-over is invisible.
      const on = Math.min(1, clock / 2.5);
      const wave = (speed: number, phase = 0) => on * Math.sin(clock * speed + phase);
      gl.uniform1f(at.breath, breathing(clock));
      gl.uniform1f(at.lean, wave(0.85));
      gl.uniform1f(at.head, 0.016 * wave(0.85, -0.7) + 0.009 * wave(1.45, 1));
      gl.uniform1f(at.nod, wave(1.1, 0.5));
      gl.uniform1f(at.hand, 0.022 * wave(1.2, 0.4) + 0.008 * wave(2.1));
      gl.uniform1f(at.sway, wave(0.85, -1.6));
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
      <canvas
        aria-hidden
        className="absolute max-w-none opacity-0"
        style={{
          left: `${(-room.x / size.w) * 100}%`,
          top: `${(-room.y / size.h) * 100}%`,
          width: `${(1 + (2 * room.x) / size.w) * 100}%`,
          height: `${(1 + room.y / size.h) * 100}%`,
        }}
      />
    </div>
  );
}

"use client";

// ФИГ. 01 — орбитальная схема процесса: raw WebGL2 wireframe, ноль
// зависимостей. Три орбиты-волос-линии (чернила по бумаге) + октаэдр-ядро
// + точка-прогресс на внешней орбите: её положение = прогресс шагов
// (scrub по треку секции), орбиты «включаются» по мере прохождения шагов.
// X-ray: без depth-test, альфа линии падает с глубиной — вид чертежа.
// Вращение авто + наклон за курсором. Reduced motion — статичный кадр.
// Контекст в cleanup НЕ теряем (урок №5: Strict Mode перемонтирует эффект
// на тот же canvas — потерянный контекст молча ломает компиляцию).

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePointerFine, useReducedMotion } from "@/lib/hooks";

type TrackRef = React.RefObject<HTMLDivElement | null>;

/* ── Минимальная mat4-математика (column-major) ── */

function m4(): Float32Array {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}

function mul(a: Float32Array, b: Float32Array): Float32Array {
  const o = m4();
  for (let c = 0; c < 4; c += 1) {
    for (let r = 0; r < 4; r += 1) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

function perspective(fovY: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(fovY / 2);
  const nf = 1 / (near - far);
  const o = m4();
  o[0] = f / aspect;
  o[5] = f;
  o[10] = (far + near) * nf;
  o[11] = -1;
  o[14] = 2 * far * near * nf;
  return o;
}

function rotX(a: number): Float32Array {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const o = m4();
  o[5] = c; o[6] = s; o[9] = -s; o[10] = c;
  return o;
}

function rotY(a: number): Float32Array {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const o = m4();
  o[0] = c; o[2] = -s; o[8] = s; o[10] = c;
  return o;
}

/** Применить mat4 (верхние 3×3) к точке — для позиции точки-прогресса */
function xform(m: Float32Array, x: number, y: number, z: number): [number, number, number] {
  return [
    m[0] * x + m[4] * y + m[8] * z,
    m[1] * x + m[5] * y + m[9] * z,
    m[2] * x + m[6] * y + m[10] * z,
  ];
}

/* ── Геометрия ── */

const SEG = 144;

function circle(radius: number): Float32Array {
  const v = new Float32Array(SEG * 3);
  for (let i = 0; i < SEG; i += 1) {
    const a = (i / SEG) * Math.PI * 2;
    v[i * 3] = Math.cos(a) * radius;
    v[i * 3 + 1] = Math.sin(a) * radius;
    v[i * 3 + 2] = 0;
  }
  return v;
}

/** Октаэдр-ядро: 12 рёбер, масштаб 0.26 */
function coreEdges(): Float32Array {
  const s = 0.26;
  const v: Array<[number, number, number]> = [
    [s, 0, 0], [-s, 0, 0], [0, s, 0], [0, -s, 0], [0, 0, s], [0, 0, -s],
  ];
  const pairs = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]];
  const out = new Float32Array(pairs.length * 6);
  pairs.forEach(([a, b], i) => {
    out.set(v[a], i * 6);
    out.set(v[b], i * 6 + 3);
  });
  return out;
}

/** Риски-деления на внешней орбите, каждые 90° */
function ticks(): Float32Array {
  const out = new Float32Array(8 * 3);
  for (let k = 0; k < 4; k += 1) {
    const a = k * Math.PI * 0.5 + Math.PI * 0.25;
    out.set([Math.cos(a) * 0.94, Math.sin(a) * 0.94, 0], k * 6);
    out.set([Math.cos(a) * 1.06, Math.sin(a) * 1.06, 0], k * 6 + 3);
  }
  return out;
}

/* Базовые наклоны орбит: «атом» из трёх плоскостей */
const TILT0 = mul(rotY(0.4), rotX(1.05));
const TILT1 = mul(rotY(1.35), rotX(-0.55));
const TILT2 = mul(rotY(-1.1), rotX(0.35));
const RADII = [1.0, 0.76, 0.52];

const LINE_VERT = `#version 300 es
in vec3 aPos;
uniform mat4 uMVP;
uniform mat4 uMV;
out float vA;
void main(){
  vec4 vp = uMV * vec4(aPos, 1.0);
  float d = clamp((-vp.z - 2.55) / 1.5, 0.0, 1.0);
  vA = mix(0.92, 0.28, d);
  gl_Position = uMVP * vec4(aPos, 1.0);
}`;

const DOT_VERT = `#version 300 es
uniform mat4 uMVP;
uniform mat4 uMV;
uniform vec3 uDot;
uniform float uSize;
out float vA;
void main(){
  vec4 vp = uMV * vec4(uDot, 1.0);
  float d = clamp((-vp.z - 2.55) / 1.5, 0.0, 1.0);
  vA = mix(0.95, 0.35, d);
  gl_Position = uMVP * vec4(uDot, 1.0);
  gl_PointSize = uSize;
}`;

const FRAG = `#version 300 es
precision highp float;
in float vA;
uniform float uAlpha;
out vec4 outColor;
void main(){
  outColor = vec4(vec3(0.078), vA * uAlpha);
}`;

const DOT_FRAG = `#version 300 es
precision highp float;
in float vA;
uniform float uAlpha;
out vec4 outColor;
void main(){
  vec2 pc = gl_PointCoord * 2.0 - 1.0;
  if (dot(pc, pc) > 1.0) discard;
  outColor = vec4(vec3(0.078), vA * uAlpha);
}`;

export default function ProcessModel({
  trackRef,
  className = "",
}: {
  trackRef?: TrackRef;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fine = usePointerFine();
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      depth: false,
      stencil: false,
    });
    if (!gl) return; // нет WebGL2 — бумага остаётся чистой

    let raf = 0;
    let running = false;
    let disposed = false;

    const compile = (type: number, src: string): WebGLShader => {
      const sh = gl.createShader(type);
      if (!sh) throw new Error("shader");
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(sh) || "compile");
      }
      return sh;
    };

    const link = (vertSrc: string, fragSrc: string): WebGLProgram => {
      const p = gl.createProgram();
      if (!p) throw new Error("program");
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vertSrc));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragSrc));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(p) || "link");
      }
      return p;
    };

    let lineProg: WebGLProgram;
    let dotProg: WebGLProgram;
    try {
      lineProg = link(LINE_VERT, FRAG);
      dotProg = link(DOT_VERT, DOT_FRAG);
    } catch (e) {
      console.warn("[ProcessModel] шейдер не собрался — модель скрыта:", e);
      return;
    }
    gl.useProgram(lineProg);
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const u = (p: WebGLProgram, name: string) => gl.getUniformLocation(p, name);
    const lMVP = u(lineProg, "uMVP");
    const lMV = u(lineProg, "uMV");
    const lAlpha = u(lineProg, "uAlpha");
    const dMVP = u(dotProg, "uMVP");
    const dMV = u(dotProg, "uMV");
    const dDot = u(dotProg, "uDot");
    const dSize = u(dotProg, "uSize");
    const dAlpha = u(dotProg, "uAlpha");

    const aPos = gl.getAttribLocation(lineProg, "aPos");
    const buf = (data: Float32Array) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return b;
    };
    const ringBufs = RADII.map((r) => buf(circle(r)));
    const coreBuf = buf(coreEdges());
    const tickBuf = buf(ticks());

    const drawGeom = (
      mode: number,
      buffer: WebGLBuffer,
      count: number,
      mvp: Float32Array,
      mv: Float32Array,
      alpha: number
    ) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(lMVP, false, mvp);
      gl.uniformMatrix4fv(lMV, false, mv);
      gl.uniform1f(lAlpha, alpha);
      gl.drawArrays(mode, 0, count);
    };

    // Состояние
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const projRef = { current: m4() };
    const progress = { current: 0 };
    const progressTarget = { current: 0 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(r.width * dpr);
      canvas.height = Math.floor(r.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      projRef.current = perspective(0.62, canvas.width / canvas.height, 0.5, 8);
      if (reduced) drawStatic();
    };

    // Наклон за курсором
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      if (r.width < 2) return;
      const nx = Math.min(1, Math.max(-1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const ny = Math.min(1, Math.max(-1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      tilt.ty = nx * 0.55;
      tilt.tx = ny * 0.4;
    };
    const onLeave = () => {
      tilt.tx = 0;
      tilt.ty = 0;
    };
    if (fine && !reduced) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    const camera = () => {
      const v = m4();
      v[14] = -2.75; // отъезд камеры
      return v;
    };

    const draw = (t: number) => {
      gl.clear(gl.COLOR_BUFFER_BIT);
      const view = camera();

      // Мир: авто-вращение + наклон за курсором
      tilt.x += (tilt.tx - tilt.x) * 0.05;
      tilt.y += (tilt.ty - tilt.y) * 0.05;
      const pitch = 0.32 + Math.sin(t * 0.11) * 0.1 + tilt.x;
      const yaw = t * 0.28 + tilt.y;
      const world = mul(rotY(yaw), rotX(pitch));

      // Ядро: контр-вращение
      const coreM = mul(mul(rotY(-t * 0.55 + tilt.y * 0.6), rotX(t * 0.4 + tilt.x * 0.6)), m4());
      const coreMV = mul(view, coreM);
      const coreMVP = mul(projRef.current, coreMV);

      gl.useProgram(lineProg);

      // Орбиты: база приглушена, «включаются» по мере шагов
      const tilts = [TILT0, TILT1, TILT2];
      for (let i = 0; i < 3; i += 1) {
        const f = Math.min(1, Math.max(0, (progress.current * 4 - (i + 0.5)) / 0.6));
        const ringMV = mul(view, mul(world, tilts[i]));
        const ringMVP = mul(projRef.current, ringMV);
        drawGeom(gl.LINE_LOOP, ringBufs[i], SEG, ringMVP, ringMV, 0.34 + 0.56 * f);
      }
      // Риски на внешней орбите
      const tickMV = mul(view, mul(world, TILT0));
      drawGeom(gl.LINES, tickBuf, 8, mul(projRef.current, tickMV), tickMV, 0.55);
      // Ядро
      drawGeom(gl.LINES, coreBuf, 24, coreMVP, coreMV, 0.7 + Math.sin(t * 1.2) * 0.1);

      // Точка-прогресс на внешней орбите: старт сверху, по часовой
      const theta = Math.PI / 2 - progress.current * Math.PI * 2;
      const [dx, dy, dz] = xform(TILT0, Math.cos(theta), Math.sin(theta), 0);
      const dotMV = mul(view, world);
      const dotMVP = mul(projRef.current, dotMV);
      gl.useProgram(dotProg);
      gl.uniformMatrix4fv(dMVP, false, dotMVP);
      gl.uniformMatrix4fv(dMV, false, dotMV);
      gl.uniform3f(dDot, dx, dy, dz);
      gl.uniform1f(dSize, 34 * dpr);
      gl.uniform1f(dAlpha, 0.12);
      gl.drawArrays(gl.POINTS, 0, 1);
      gl.uniform1f(dSize, 12 * dpr);
      gl.uniform1f(dAlpha, 0.95);
      gl.drawArrays(gl.POINTS, 0, 1);
    };

    const drawStatic = () => {
      progress.current = progressTarget.current || 0.4;
      draw(3.2);
    };

    const paused = { current: false };

    const loop = (now: number) => {
      if (disposed) return;
      progress.current += (progressTarget.current - progress.current) * 0.08;
      draw(now / 1000);
      if (paused.current || document.hidden) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (disposed || running || paused.current || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    // Прогресс по треку шагов — тот же диапазон, что у чернильной линии
    const stCtx = gsap.context(() => {
      const track = trackRef?.current;
      if (!track) return;
      ScrollTrigger.create({
        trigger: track,
        start: "top 65%",
        end: "bottom 70%",
        onUpdate: (self) => {
          progressTarget.current = self.progress;
          if (reduced) drawStatic();
        },
      });
    }, wrap);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    // Рисуем только пока схема в кадре: вне экрана rAF-цикл и WebGL-контекст
    // не жгут CPU/GPU (сцена ниже по странице, часто вообще не видна).
    let inView = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          paused.current = false;
          if (reduced) drawStatic();
          else start();
        } else {
          paused.current = true;
          cancelAnimationFrame(raf);
          running = false;
        }
      },
      { rootMargin: "160px" }
    );
    io.observe(wrap);

    const onVisibility = () => {
      if (!document.hidden && inView && !reduced) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      drawStatic();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (fine && !reduced) {
        window.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
      }
      stCtx.revert();
      // loseContext не зовём — урок №5 (Strict Mode перемонтирует на тот же canvas)
    };
  }, [reduced, fine, trackRef]);

  return (
    <div ref={wrapRef} aria-hidden className={`relative ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

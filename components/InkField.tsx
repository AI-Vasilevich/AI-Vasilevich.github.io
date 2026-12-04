"use client";

// Жидкие чернила: WebGL-фон тёмного мира. Фиксированный canvas на z-[-3]:
// тёмные секции прозрачны — шейдер виден сквозь них, бумажные красят фон
// непрозрачно — сами его накрывают (жёсткий срез миров делает видимость
// автоматической). Интерактив: курсор размешивает поле и оставляет гаснущий
// штрих, скорость скролла мягко подгоняет поток, зоны секций задают
// темперамент. Ноль зависимостей: raw WebGL2, один контекст на сайт.
// Паузы: мир = бумага, скрытая вкладка; reduced-motion — статичный кадр;
// coarse pointer — дрейф без мыши и лёгкое разрешение. Время зациклено
// (урок №9): периодическая решётка + wrap сдвигов — точность шейдера
// не деградирует при любом аптайме.

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePointerFine, useReducedMotion } from "@/lib/hooks";
import { useSite } from "./site-context";

/** Точек в светящемся штрихе за курсором */
const TRAIL = 16;

const VERT = `#version 300 es
void main(){
  // Полноэкранный треугольник без единого атрибута
  vec2 v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;

uniform vec2 uRes;         // размер backing-store
uniform float uTime;
uniform vec2 uMouse;       // px в backing-координатах, y — снизу
uniform float uStir;       // энергия курсора 0..1
uniform float uSpeed;      // скорость скролла 0..1
uniform float uIntensity;  // «темперамент» зоны 0..1
uniform vec3 uTrail[${TRAIL}]; // x, y px (y снизу), z — сила 0..1
out vec4 outColor;

// Хэш по целочисленной решётке С ПЕРИОДОМ 8 (урок №9): маска & 7u делает
// поле строго 8-периодичным — временные сдвиги домена зацикливаются на
// период, стык кольца поле не замечает. pcg на uint (урок №8): floor-ячейки
// точно представимы в float32 при любом аптайме, uint-арифметика не теряет
// точность (прежний fract-хэш терял младшие биты — шум вырождался).
float hash(vec2 cell){
  uvec2 i = uvec2(ivec2(floor(cell))) & 7u;
  uint h = i.x * 374761393u + i.y * 668265263u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  h ^= h >> 16u;
  return float(h & 0x00FFFFFFu) / 16777216.0;
}

float vnoise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p){
  float v = 0.0;
  float amp = 0.55;
  // Целочисленная октавная матрица (вращение 26.6°, масштаб √5): целые
  // элементы сохраняют 8-периодичность решётки сквозь октавы — условие
  // бесшовного кольца времени (урок №9)
  for (int i = 0; i < 4; i++){
    v += amp * vnoise(p);
    p = mat2(2.0, 1.0, -1.0, 2.0) * p;
    amp *= 0.5;
  }
  return v;
}

void main(){
  // Квадратные координаты (px/uRes.y) — аспект учтён автоматически
  vec2 p = gl_FragCoord.xy / uRes.y;
  vec2 mp = uMouse / uRes.y;

  // Размешивание курсором: вихрь + растяжение вокруг указателя
  vec2 d = p - mp;
  float md2 = dot(d, d);
  float infl = exp(-md2 * 18.0) * uStir;
  p += vec2(-d.y, d.x) * infl * 0.55;
  p += d * infl * 0.35;

  // Время: базовый дрейф + лёгкий разгон от скролла и «температуры» зоны.
  // Кольцо (урок №9): t зациклен mod 800 (все коэффициенты сдвигов дают
  // целые кратности решётки), каждый временной сдвиг домена — mod 8
  // (период решётки): скачок на стыке равен периоду, поле его не замечает;
  // координаты навсегда малы — точность fp32 не деградирует с аптаймом
  float t = mod(uTime * (0.05 + uSpeed * 0.05 + uIntensity * 0.02), 800.0);

  // Скролл мягко подгоняет поле — без «закипания», чтение важнее
  p.y -= uSpeed * 0.08 * (fbm(p * 2.0 + mod(t, 8.0)) - 0.5);

  // Двойное искривление домена — жидкая динамика (сдвиги зациклены)
  vec2 q = vec2(
    fbm(p * 1.35 + vec2(0.0, mod(t * 0.9, 8.0))),
    fbm(p * 1.35 + vec2(5.2, 1.3) - mod(t * 0.7, 8.0))
  );
  vec2 r = vec2(
    fbm(p * 1.60 + 2.6 * q + vec2(1.7, 9.2) + mod(t * 0.35, 8.0)),
    fbm(p * 1.60 + 2.6 * q + vec2(8.3, 2.8) - mod(t * 0.28, 8.0))
  );
  float f = fbm(p * 1.50 + 2.4 * r);

  // База: глубокие чернила + крупные тени для глубины
  float cloud = fbm(p * 0.9 + r * 1.5 - mod(t * 0.2, 8.0));
  vec3 col = vec3(0.019, 0.020, 0.024);
  col += vec3(0.045, 0.050, 0.062) * smoothstep(0.35, 0.85, cloud);

  // Хромовые прожилки: тонкие линии уровня поля, маскируются вторым потоком
  float boost = 1.0 + uSpeed * 0.30 + uStir * 0.5;
  float mask = smoothstep(0.32, 0.72, q.y);
  float veinCore = smoothstep(0.045, 0.0, abs(f - 0.50)) * mask;
  float veinHalo = smoothstep(0.14, 0.0, abs(f - 0.50)) * mask;
  col += vec3(0.72, 0.76, 0.83) * veinHalo * 0.045 * boost;
  col += mix(vec3(0.70, 0.74, 0.82), vec3(0.95, 0.96, 0.98), q.x) * veinCore * 0.24 * boost;

  // Вторая семья: тоньше и реже, живёт внутри облаков
  float veinB = smoothstep(0.030, 0.0, abs(f - 0.30)) * smoothstep(0.52, 0.9, cloud);
  col += vec3(0.60, 0.64, 0.72) * veinB * 0.16;

  // Светящийся штрих за курсором: 16 точек с диффузным затуханием
  float tr = 0.0;
  for (int i = 0; i < ${TRAIL}; i++){
    float s = uTrail[i].z;
    if (s > 0.001){
      vec2 td = p - uTrail[i].xy / uRes.y;
      tr += exp(-dot(td, td) * 90.0) * s;
    }
  }
  col += vec3(0.72, 0.76, 0.83) * tr * 0.20;

  // Мягкое свечение под самим курсором
  col += vec3(0.72, 0.76, 0.83) * exp(-md2 * 14.0) * uStir * 0.08;

  outColor = vec4(col, 1.0);
}`;

/** Темперамент чернил по зонам: hero кипит, FAQ спокоен */
const ZONES: Array<[string, number]> = [
  ["#top", 1],
  ["#why", 0.7],
  ["#services", 0.85],
  ["#portfolio", 0.9],
  ["#advantages", 0.75],
  ["#faq", 0.5],
  ["footer", 0.6],
];

export default function InkField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fine = usePointerFine();
  const reduced = useReducedMotion();
  const { world } = useSite();

  const intensity = useRef(0.8);
  const intensityTarget = useRef(0.8);
  const pausedRef = useRef(false);
  const resumeRef = useRef<() => void>(() => {});

  // Зоны секций: ScrollTrigger переключает целевую «температуру»
  useEffect(() => {
    const ctx = gsap.context(() => {
      for (const [sel, value] of ZONES) {
        const el = document.querySelector(sel);
        if (!el) continue;
        ScrollTrigger.create({
          trigger: el,
          start: "top 75%",
          end: "bottom 25%",
          onToggle: (self) => {
            if (self.isActive) intensityTarget.current = value;
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  // Мир не должен останавливать анимацию фона: при переходе из чёрной
  // секции в белую (бумажный мир) чёрная анимация продолжается, бумажный
  // слой закрывает её визуально — замораживать фон скроллом нельзя
  useEffect(() => {
    pausedRef.current = false;
    resumeRef.current();
  }, [world]);

  // Основной GL-цикл
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return; // нет WebGL2 — остаётся ровный чернильный фон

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

    const program = gl.createProgram();
    try {
      if (!program) throw new Error("program");
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || "link");
      }
    } catch (e) {
      console.warn("[InkField] шейдер не собрался — фон останется чернильным:", e);
      return;
    }
    gl.useProgram(program);

    const U = (name: string) => gl.getUniformLocation(program, name);
    const uRes = U("uRes");
    const uTime = U("uTime");
    const uMouse = U("uMouse");
    const uStir = U("uStir");
    const uSpeed = U("uSpeed");
    const uIntensity = U("uIntensity");
    const uTrail = U("uTrail[0]");

    gl.bindVertexArray(gl.createVertexArray());

    // Cap DPR + лёгкое разрешение на touch: шейдер низкочастотный,
    // апскейл незаметен, GPU экономится ощутимо
    const scale = () => Math.min(window.devicePixelRatio || 1, 1.5) * (fine ? 0.8 : 0.55);

    const resize = () => {
      const s = scale();
      canvas.width = Math.max(2, Math.floor(window.innerWidth * s));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * s));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    // Состояние интерактива
    const mouse = { x: -1e4, y: -1e4, seen: false };
    let stir = 0;
    let speed = 0;
    let lastScroll = window.scrollY;
    const trail = new Float32Array(TRAIL * 3);

    const onMove = (e: PointerEvent) => {
      const s = scale();
      const nx = e.clientX * s;
      const ny = canvas.height - e.clientY * s; // gl_FragCoord: y снизу
      stir = Math.min(1, stir + Math.hypot(nx - mouse.x, ny - mouse.y) / 900);
      mouse.x = nx;
      mouse.y = ny;
      mouse.seen = true;
    };
    const onLeave = () => {
      mouse.seen = false;
    };

    if (fine && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    const draw = (time: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uStir, stir);
      // Фон при скролле вообще не должен меняться — скролл больше не влияет
      gl.uniform1f(uSpeed, 0);
      gl.uniform1f(uIntensity, 0.8);
      gl.uniform3fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      if (disposed) return;

      // Затухания и сглаживания
      stir *= 0.94;
      const dy = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      speed += (Math.min(dy / 150, 1) - speed) * 0.05;
      intensity.current += (intensityTarget.current - intensity.current) * 0.04;

      // След: новые точки сверху, сила гаснет
      trail.copyWithin(3, 0, (TRAIL - 1) * 3);
      if (mouse.seen) {
        trail[0] = mouse.x;
        trail[1] = mouse.y;
        trail[2] = 0.22 + stir * 0.78;
      }
      for (let i = 2; i < trail.length; i += 3) trail[i] *= 0.9;

      draw(now / 1000);

      // Пауза/вкладка: кадр замирает, следующий не планируется
      if (pausedRef.current || document.hidden) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (disposed || running || pausedRef.current || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    resumeRef.current = start;

    const onVisibility = () => {
      if (!document.hidden) {
        // Без сброса первый кадр после долгой неактивности меряет dy
        // от старого lastScroll — спайк speed на ровном месте
        lastScroll = window.scrollY;
        // Сбрасываем скорость скролла: smoothed-состояние не должно
        // «догреваться» от прошлой сессии после долгого idle
        speed = 0;
        start();
      }
    };
    const onResize = () => {
      resize();
      if (reduced) draw(47.0);
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      // Статичная композиция без rAF
      draw(47.0);
    } else {
      start();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resumeRef.current = () => {};
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (fine && !reduced) {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
      }
      // loseContext здесь НЕ зовём: Strict Mode перемонтирует эффект на том
      // же canvas — потерянный контекст молча ломает компиляцию шейдера
      // (пустой info log). Контекст освобождается GC вместе с canvas.
    };
  }, [reduced, fine]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[-3]">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

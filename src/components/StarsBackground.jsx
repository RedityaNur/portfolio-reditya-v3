import { useEffect, useRef } from "react";

// Latar belakang: titik, bintang berkilau 4 sudut, tanda silang kecil,
// dan bintang jatuh berekor tipis. Warna emas dan cokelat lembut.
const COLORS = ["150,99,59", "120,84,66"];
const pick = () => COLORS[Math.random() < 0.55 ? 0 : 1];
const rand = (a, b) => a + Math.random() * (b - a);

// Jumlah per 100.000 px² layar dan rentang ukuran (px). Sengaja jarang,
// dengan campuran bintang kecil, sedang, dan besar.
const KINDS = [
  { type: "dot", per: 2.2, r: [0.9, 2.2] },
  { type: "sparkle", per: 1.0, r: [3, 5] },
  { type: "sparkle", per: 0.6, r: [6, 9] },
  { type: "sparkle", per: 0.25, r: [11, 16] },
  { type: "cross", per: 0.8, r: [2, 3.2] },
  { type: "streak", per: 0.4, r: [5, 8] },
];

function StarsBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let items = [];
    let raf = 0;

    const spawn = (type, [rMin, rMax]) => {
      const base = {
        type,
        r: rand(rMin, rMax),
        x: Math.random() * w,
        y: Math.random() * h,
        c: pick(),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.01, 0.03),
        vx: rand(-0.06, 0.06),
        vy: rand(-0.12, -0.02),
      };
      // bintang jatuh: meluncur pelan ke kiri-bawah, ekor ke arah sebaliknya
      if (type === "streak") {
        return {
          ...base,
          vx: -rand(0.25, 0.5),
          vy: rand(0.12, 0.3),
          tail: rand(35, 60),
        };
      }
      return base;
    };

    const make = () => {
      const area = (w * h) / 100000;
      items = KINDS.flatMap(({ type, per, r }) =>
        Array.from({ length: Math.max(1, Math.round(area * per)) }, () =>
          spawn(type, r)
        )
      );
    };

    const sparkle = (x, y, r) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of items) {
        const tw = reduce ? 0.7 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(${s.c},${tw})`;
        ctx.strokeStyle = `rgba(${s.c},${tw})`;

        if (s.type === "dot") {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (s.type === "cross") {
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r, s.y - s.r);
          ctx.lineTo(s.x + s.r, s.y + s.r);
          ctx.moveTo(s.x + s.r, s.y - s.r);
          ctx.lineTo(s.x - s.r, s.y + s.r);
          ctx.stroke();
        } else {
          const size = s.r * (0.7 + 0.3 * tw);
          if (s.type === "streak") {
            // ekor tipis di belakang arah gerak
            const len = Math.hypot(s.vx, s.vy) || 1;
            const tx = s.x - (s.vx / len) * s.tail;
            const ty = s.y - (s.vy / len) * s.tail;
            const g = ctx.createLinearGradient(s.x, s.y, tx, ty);
            g.addColorStop(0, `rgba(${s.c},${0.5 * tw})`);
            g.addColorStop(1, `rgba(${s.c},0)`);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();
          }
          sparkle(s.x, s.y, size);
        }
      }
    };

    const tick = () => {
      for (const s of items) {
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.speed;
        const m = 80;
        if (s.x < -m) s.x = w + m;
        if (s.x > w + m) s.x = -m;
        if (s.y < -m) s.y = h + m;
        if (s.y > h + m) s.y = -m;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      make();
      draw();
    };

    // Jeda saat tab tidak terlihat (hemat baterai)
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!reduce && !document.hidden) raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

export default StarsBackground;

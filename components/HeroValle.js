"use client";
import { useEffect, useRef } from "react";

// Portada: el valle al atardecer, con el Cristo en el cerro y el teleférico subiendo.
// Las capas se mueven con el puntero a distinta velocidad (parallax) para dar profundidad.
export default function HeroValle({ children, className = "" }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const capas = [...el.querySelectorAll("[data-depth]")];
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    const pintar = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      for (const c of capas) {
        const d = Number(c.dataset.depth);
        c.style.transform = `translate(${(cx * d * -260).toFixed(2)}px, ${(cy * d * -120).toFixed(2)}px)`;
      }
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(pintar) : 0;
    };
    const mover = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(pintar);
    };
    const salir = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(pintar);
    };

    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", salir);
    return () => {
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", salir);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={`hero ${className}`} ref={root}>
      <svg className="hero-scene" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="hv-sol" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#F2B134" stopOpacity=".95" />
            <stop offset=".45" stopColor="#E0703F" stopOpacity=".45" />
            <stop offset="1" stopColor="#E0703F" stopOpacity="0" />
          </radialGradient>
          <pattern id="hv-aguayo" width="120" height="26" patternUnits="userSpaceOnUse">
            <rect width="120" height="26" fill="#15112B" />
            <rect width="34" height="26" fill="#C2275F" />
            <rect x="34" width="8" height="26" fill="#F2B134" />
            <rect x="42" width="30" height="26" fill="#1FB5A9" />
            <rect x="72" width="6" height="26" fill="#F6F0E3" />
            <rect x="78" width="28" height="26" fill="#2A2150" />
            <rect x="106" width="8" height="26" fill="#F2B134" />
          </pattern>
        </defs>

        <g data-depth="0.01">
          {[[180, 90], [420, 160], [610, 70], [820, 130], [990, 60], [1240, 110], [1420, 70], [1530, 170], [300, 230]].map(([x, y], i) => (
            <circle key={i} className="estrella" cx={x} cy={y} r="1.8" fill="#F6F0E3" style={{ animationDelay: `${(i * 0.7).toFixed(1)}s` }} />
          ))}
        </g>

        <g data-depth="0.02">
          <circle cx="1180" cy="470" r="300" fill="url(#hv-sol)" />
        </g>

        <g data-depth="0.03">
          <g className="nube">
            <ellipse cx="380" cy="230" rx="130" ry="14" fill="#F6F0E3" opacity=".12" />
            <ellipse cx="470" cy="214" rx="80" ry="10" fill="#F6F0E3" opacity=".1" />
          </g>
          <g className="nube nube-b">
            <ellipse cx="1060" cy="190" rx="150" ry="12" fill="#F6F0E3" opacity=".1" />
          </g>
        </g>

        <g data-depth="0.02">
          <path d="M-120 520 L100 400 L250 470 L430 330 L610 450 L770 380 L960 480 L1130 400 L1320 500 L1500 410 L1720 490 V720 H-120Z" fill="#3A2D5E" />
        </g>
        <g data-depth="0.035">
          <path d="M-120 585 L90 500 L230 545 L420 455 L600 545 L820 485 L1010 565 L1200 480 L1400 555 L1720 500 V720 H-120Z" fill="#4B2F5A" />
        </g>

        <g data-depth="0.06">
          <path d="M620 720 C760 580 960 480 1170 448 C1320 428 1480 480 1720 570 V720Z" fill="#241A33" />
          {/* Cable y pilonas del teleférico */}
          <line x1="150" y1="655" x2="1150" y2="438" stroke="#F6F0E3" strokeOpacity=".5" strokeWidth="2" />
          {[[430, 598], [720, 535], [960, 483]].map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={x} y2={y + 46} stroke="#F6F0E3" strokeOpacity=".35" strokeWidth="3" />
          ))}
          <g transform="translate(150 655)">
            <g className="gondola gondola-sube">
              <line y1="0" y2="16" stroke="#F6F0E3" strokeWidth="2" />
              <rect x="-17" y="16" width="34" height="24" rx="5" fill="#F2B134" />
              <rect x="-11" y="22" width="9" height="9" rx="2" fill="#15112B" />
              <rect x="2" y="22" width="9" height="9" rx="2" fill="#15112B" />
            </g>
          </g>
          <g transform="translate(1150 438)">
            <g className="gondola gondola-baja">
              <line y1="0" y2="16" stroke="#F6F0E3" strokeWidth="2" />
              <rect x="-17" y="16" width="34" height="24" rx="5" fill="#C2275F" />
              <rect x="-11" y="22" width="9" height="9" rx="2" fill="#15112B" />
              <rect x="2" y="22" width="9" height="9" rx="2" fill="#15112B" />
            </g>
          </g>
          {/* Cristo de la Concordia */}
          <g transform="translate(1190 452)" fill="#F6F0E3">
            <circle cx="0" cy="-70" r="70" fill="#F2B134" opacity=".16" />
            <rect x="-17" y="-34" width="34" height="34" />
            <path d="M-10 -34 L-13 -124 L13 -124 L10 -34Z" />
            <rect x="-58" y="-118" width="116" height="10" rx="5" />
            <circle cx="0" cy="-136" r="10" />
          </g>
        </g>

        <g data-depth="0.1">
          <path d="M-120 720 V650 C200 618 420 662 700 640 C1000 618 1300 660 1720 626 V720Z" fill="#120E22" />
          <rect x="-120" y="674" width="1840" height="26" fill="url(#hv-aguayo)" />
        </g>
      </svg>
      <div className="container hero-copy">{children}</div>
    </section>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

// Ticket con inclinación 3D que sigue al mouse y un reflejo de luz.
// Aparece una sola vez al entrar en pantalla. En táctil no se inclina.
export default function TiltCard({ href, className = "", delay = 0, children }) {
  const wrap = useRef(null);
  const tilt = useRef(null);
  const glare = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function mover(e) {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = tilt.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    tilt.current.style.transform = `rotateX(${((0.5 - y) * 8).toFixed(2)}deg) rotateY(${((x - 0.5) * 10).toFixed(2)}deg)`;
    glare.current.style.background = `radial-gradient(circle at ${(x * 100).toFixed(0)}% ${(y * 100).toFixed(0)}%, rgba(255,255,255,.55), transparent 55%)`;
    glare.current.style.opacity = "1";
  }

  function salir() {
    tilt.current.style.transform = "";
    glare.current.style.opacity = "0";
  }

  return (
    <div ref={wrap} className={`tk ${className}`} style={{ "--d": `${delay}ms` }}>
      <Link href={href} className="tk-link" onPointerMove={mover} onPointerLeave={salir}>
        <div ref={tilt} className="tk-tilt">
          <div className="tk-card">
            {children}
            <span ref={glare} className="tk-glare" aria-hidden="true" />
          </div>
        </div>
      </Link>
    </div>
  );
}

"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { APP_NAME } from "@/lib/data";
import { resetTodo } from "@/lib/store";

const NAV = [
  { href: "/catalogo", label: "Explorar", match: ["/catalogo", "/lugar", "/logro"] },
  { href: "/fiestas", label: "Fiestas", match: ["/fiestas"] },
  { href: "/asistente", label: "Asistente", match: ["/asistente"] },
  { href: "/descuento", label: "Descuento", match: ["/descuento"] },
  { href: "/bitacora", label: "Bitácora", match: ["/bitacora"] },
];

export default function Header({ user, tono }) {
  const pathname = usePathname();
  const router = useRouter();

  function salir() {
    resetTodo();
    router.push("/");
  }

  return (
    <header className={`header${tono === "noche" ? " header-dark" : ""}`}>
      <div className="container header-in">
        <Link href="/catalogo" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          {APP_NAME}
        </Link>
        <nav className="nav" aria-label="Navegación principal">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={n.match.some((m) => pathname.startsWith(m)) ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="user-chip">
          {user ? <span>Hola, {user.apodo}</span> : null}
          <button className="link-btn" onClick={salir}>Salir</button>
        </div>
      </div>
    </header>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUser } from "@/lib/store";

// Devuelve el usuario guardado. Si no hay, manda al registro y vuelve después.
export default function useUsuario({ requerido = true } = {}) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const u = getUser();
    setUser(u);
    setListo(true);
    if (!u && requerido) {
      const next = window.location.pathname + window.location.search;
      router.replace(`/?next=${encodeURIComponent(next)}`);
    }
  }, [requerido, router]);

  return { user, listo };
}

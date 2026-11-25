"use client";
import { useEffect } from "react";

// Registra el service worker (la app instalable y el modo sin conexión básico).
export default function RegistrarSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator && window.location.protocol === "https:") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}

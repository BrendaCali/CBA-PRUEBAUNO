"use client";
import Header from "./Header";
import useUsuario from "./useUsuario";

// Marco de las pantallas que requieren cuenta: cabecera + contenedor.
export default function Shell({ children }) {
  const { user, listo } = useUsuario();
  if (!listo || !user) return null;
  return (
    <>
      <Header user={user} />
      <main className="container page">
        {typeof children === "function" ? children(user) : children}
      </main>
    </>
  );
}

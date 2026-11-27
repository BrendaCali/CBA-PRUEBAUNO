"use client";
import Header from "./Header";
import useUsuario from "./useUsuario";

// Marco de las pantallas que requieren cuenta: cabecera + contenedor.
// `bare`: sin contenedor, para pantallas que usan todo el ancho. `tono="noche"`: cabecera oscura.
export default function Shell({ children, bare = false, tono }) {
  const { user, listo } = useUsuario();
  if (!listo || !user) return null;
  const contenido = typeof children === "function" ? children(user) : children;
  return (
    <>
      <Header user={user} tono={tono} />
      {bare ? contenido : <main className="container page">{contenido}</main>}
    </>
  );
}

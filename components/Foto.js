// Marcador de foto hasta que el equipo suba las reales.
export default function Foto({ label, src, height = 200, alt = "" }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="foto-img" src={src} alt={alt || label} style={{ height }} />;
  }
  return (
    <div className="foto" style={{ height }} role="img" aria-label={`Foto pendiente: ${label}`}>
      FOTO · {String(label).toUpperCase()}
    </div>
  );
}

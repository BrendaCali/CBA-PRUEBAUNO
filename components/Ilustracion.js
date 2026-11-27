// Ilustraciones propias para cada lugar mientras no hay fotos reales.
// Cuando un lugar tenga `foto` en lib/data.js (y `credito` si la licencia lo pide), se muestra la foto.

const VB = { viewBox: "0 0 400 260", preserveAspectRatio: "xMidYMid slice", focusable: "false" };

function Cristo() {
  return (
    <svg {...VB}>
      <defs>
        <linearGradient id="il-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2150" />
          <stop offset=".55" stopColor="#C2275F" />
          <stop offset="1" stopColor="#F2B134" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#il-c)" />
      <circle cx="250" cy="196" r="64" fill="#F2B134" opacity=".5" />
      <path d="M0 260 V204 C80 172 160 154 250 154 C320 154 360 172 400 192 V260Z" fill="#1B1630" />
      <g transform="translate(250 156)" fill="#F6F0E3">
        <rect x="-9" y="-16" width="18" height="16" />
        <path d="M-5 -16 L-7 -64 L7 -64 L5 -16Z" />
        <rect x="-31" y="-62" width="62" height="6" rx="3" />
        <circle cx="0" cy="-72" r="6" />
      </g>
    </svg>
  );
}

function Teleferico() {
  return (
    <svg {...VB}>
      <defs>
        <linearGradient id="il-t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1F2A6B" />
          <stop offset=".6" stopColor="#B8306B" />
          <stop offset="1" stopColor="#F2B134" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#il-t)" />
      <path d="M0 260 V190 L90 140 L170 185 L270 120 L400 190 V260Z" fill="#2A2150" opacity=".9" />
      <path d="M0 260 V220 L120 185 L230 225 L330 190 L400 215 V260Z" fill="#1B1630" />
      <line x1="0" y1="212" x2="400" y2="72" stroke="#F6F0E3" strokeOpacity=".7" strokeWidth="2" />
      <line x1="120" y1="170" x2="120" y2="214" stroke="#F6F0E3" strokeOpacity=".5" strokeWidth="3" />
      <g transform="translate(236 138)">
        <line y1="0" y2="14" stroke="#F6F0E3" strokeWidth="2" />
        <rect x="-18" y="14" width="36" height="24" rx="5" fill="#F2B134" />
        <rect x="-12" y="20" width="10" height="10" rx="2" fill="#1B1630" />
        <rect x="2" y="20" width="10" height="10" rx="2" fill="#1B1630" />
      </g>
    </svg>
  );
}

function Arcos() {
  return (
    <svg {...VB}>
      <rect width="400" height="260" fill="#2A2150" />
      <path d="M60 260 V150 a140 140 0 0 1 280 0 V260Z" fill="#C2275F" />
      <path d="M100 260 V150 a100 100 0 0 1 200 0 V260Z" fill="#F2B134" />
      <path d="M140 260 V150 a60 60 0 0 1 120 0 V260Z" fill="#1FB5A9" />
      <path d="M176 260 V150 a24 24 0 0 1 48 0 V260Z" fill="#15112B" />
    </svg>
  );
}

function Plato() {
  return (
    <svg {...VB}>
      <rect width="400" height="260" fill="#F2B134" />
      <circle cx="200" cy="130" r="150" fill="#E0703F" opacity=".35" />
      <path d="M110 150 H290 a90 90 0 0 1 -180 0Z" fill="#C2275F" />
      <rect x="100" y="142" width="200" height="12" rx="6" fill="#F6F0E3" />
      <g stroke="#1B1630" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M160 120 C145 100 175 90 160 68" />
        <path d="M200 120 C185 100 215 90 200 62" />
        <path d="M240 120 C225 100 255 90 240 68" />
      </g>
    </svg>
  );
}

function Cambio() {
  return (
    <svg {...VB}>
      <rect width="400" height="260" fill="#1FB5A9" />
      <g fill="#F2B134" stroke="#1B1630" strokeWidth="4">
        <ellipse cx="150" cy="178" rx="62" ry="16" />
        <ellipse cx="150" cy="160" rx="62" ry="16" />
        <ellipse cx="150" cy="142" rx="62" ry="16" />
        <ellipse cx="270" cy="150" rx="52" ry="52" />
      </g>
      <text x="270" y="162" textAnchor="middle" fontFamily="sans-serif" fontWeight="800" fontSize="34" fill="#1B1630">Bs</text>
    </svg>
  );
}

const ESCENAS = {
  cristo: Cristo,
  teleferico: Teleferico,
  "lugar-3": Arcos,
  "plato-tipico": Plato,
  "casa-de-cambio": Cambio,
};

export default function Ilustracion({ lugar }) {
  if (lugar.foto) {
    // eslint-disable-next-line @next/next/no-img-element
    return <div className="ilu"><img src={lugar.foto} alt={lugar.nombre} /></div>;
  }
  const Escena = ESCENAS[lugar.id] || Arcos;
  return (
    <div className="ilu" role="img" aria-label={`Ilustración de ${lugar.nombre}`}>
      <Escena />
    </div>
  );
}

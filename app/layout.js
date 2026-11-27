import "./globals.css";
import "./noche.css";
import Registrar from "@/components/RegistrarSW";

export const metadata = {
  title: "Cochabamba · diario de viaje",
  description:
    "Descubre lugares y fiestas de Cochabamba, gana logros y arma tu diario de viaje.",
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#B8472F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Nunito+Sans:wght@400;600;700&family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Hanken+Grotesk:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body>
        {children}
        <Registrar />
      </body>
    </html>
  );
}

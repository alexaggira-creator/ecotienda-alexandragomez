import './globals.css';

export const metadata = {
  title: 'Voltaica | Tienda de Energía Eficiente y Soluciones frente a El Niño 2026',
  description: 'Aplicación web completa con frontend en Next.js y backend API REST por capas en Express con SQLite.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-theme="light">
      <body>{children}</body>
    </html>
  );
}

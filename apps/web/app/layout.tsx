import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRM Odontologico",
  description: "Gestion de pacientes, turnos y tratamientos odontologicos"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

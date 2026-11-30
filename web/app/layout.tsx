import type { Metadata } from "next";
import "./globals.css";
import "./portal.css";

export const metadata: Metadata = {
  title: "EngineerAI Technologies | Engineering Technology",
  description:
    "EngineerAI Technologies (Pty) Ltd is a South African engineering technology venture developing accessible digital tools for engineering learning, analysis and professional workflows.",
  applicationName: "EngineerAI Technologies",
  openGraph: {
    title: "EngineerAI Technologies",
    description: "Engineering insight for better work.",
    type: "website",
    locale: "en_ZA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}

import type { CSSProperties, ReactNode } from "react";

/**
 * Playfair Display + Poppins, loaded by the BROWSER from Google Fonts.
 * (next/font/google downloads fonts at BUILD time, which breaks the Vercel build
 * whenever Google Fonts is unreachable or answers with unexpected CSS.)
 * Falls back to Georgia / system fonts if the stylesheet cannot load.
 */
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Poppins:wght@400;500;600;700&display=swap";

const vars = {
  "--font-playfair": "'Playfair Display', Georgia, serif",
  "--font-poppins": "'Poppins', system-ui, sans-serif",
} as CSSProperties;

export default function FontScope({ children }: { children: ReactNode }) {
  return (
    <div style={vars} className="font-sans">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={FONTS_URL} precedence="default" />
      {children}
    </div>
  );
}

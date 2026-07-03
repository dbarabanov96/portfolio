import type { Metadata } from "next";

// Self-hosted fonts (bundled at build time, no runtime call to Google Fonts)
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dmitrii Barabanov — AI Motion Designer / 3D & Motion Artist",
  description:
    "Motion Designer with 8 years of experience in 2D/3D animation and video production. Commercials, branding and VFX content using After Effects, Cinema 4D, Blender and AI tools.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

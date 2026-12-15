import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./landing.css";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/patrick-hand/400.css";

export const metadata: Metadata = {
  title: "Subsurface",
  description:
    "Build your own underwater camera from a glass jar and a few cheap parts, put it in a river or canal, and add what you find to a shared map of the UK’s waterways.",
  icons: {
    icon: "/favicon.ico",
  },
};

// the inner pages are laid out for a wide screen, so phones show them zoomed out to fit
export const viewport: Viewport = { width: 1200, initialScale: undefined };

// runs before the page paints, so someone who has turned animation off never sees a flash of movement
// (it reads the same "ss-motion" choice as the nav button in components/Motion.tsx)
const MOTION_BOOT = `try{var s=localStorage.getItem("ss-motion");var r=matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.motion=(s?s==="off":r)?"off":"on"}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

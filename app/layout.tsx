import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./landing.css";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/patrick-hand/400.css";
// the easy-read font, only used when someone switches it on in the comfort settings
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource/atkinson-hyperlegible/400-italic.css";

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

// runs before the page paints, so the comfort settings (components/Motion.tsx) are in place from the first frame:
// no flash of movement, colour or text size for someone who has changed them
const MOTION_BOOT = `try{var d=document.documentElement.dataset,g=function(k){return localStorage.getItem(k)};var s=g("ss-motion");var r=matchMedia("(prefers-reduced-motion: reduce)").matches;d.motion=(s?s==="off":r)?"off":"on";d.calm=g("ss-calm")||"off";d.text=g("ss-text")||"normal";d.font=g("ss-font")||"normal"}catch(e){}`;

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

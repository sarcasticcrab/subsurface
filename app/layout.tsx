import type { Metadata } from "next";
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=1200" />
      </head>
      <body>{children}</body>
    </html>
  );
}

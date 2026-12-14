import type { Viewport } from "next";
import Landing from "./components/landing/Landing";

// the landing page has its own phone layout, so phones see it at their real width
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function Home() {
  return <Landing />;
}

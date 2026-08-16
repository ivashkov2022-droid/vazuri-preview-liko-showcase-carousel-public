import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LIMINAL — Festival of Moving Image & Sound",
  description: "Four nights of performance, film, sound and light across the city.",
  metadataBase: new URL("https://liminal-showcase-festival.ivv2.chatgpt.site"),
  openGraph: {
    title: "LIMINAL — Festival of Moving Image & Sound",
    description: "Four nights of performance, film, sound and light across the city.",
    type: "website",
    images: [{ url: "/og.png", width: 1672, height: 939, alt: "LIMINAL 26 — Moving Image & Sound" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LIMINAL — Festival of Moving Image & Sound",
    description: "Four nights of performance, film, sound and light across the city.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

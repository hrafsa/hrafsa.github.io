import type { Metadata } from "next";
import localFont from "next/font/local";
import { readFileSync } from "node:fs";
import "./tailwind.css";

const figtree = localFont({
  src: "./figtree.woff2",
  weight: "300 900",
  variable: "--figtree",
  display: "block",
  preload: true,
});

export const metadata: Metadata = {
  title: "hrafsa — Developer",
  description: "I’m hrafsa, a developer who builds websites and apps. Take a look at my projects and get in touch.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Read on render so dev requests and static exports use the current sprite.
  const poses = readFileSync("public/poses.svg", "utf8");
  return (
    <html lang="en" data-scroll-behavior="smooth" className={figtree.variable}>
      <body>
        <div hidden aria-hidden="true" dangerouslySetInnerHTML={{ __html: poses }}/>
        {children}
      </body>
    </html>
  );
}

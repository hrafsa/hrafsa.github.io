import type { Metadata } from "next";
import "./tailwind.css";

export const metadata: Metadata = {
  title: "hrafsa — Developer",
  description: "I build small tools for games, puzzles, and everyday problems. Explore MLBB Draft and Meowdoku Solver.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import { SmoothScroll } from "@/components/navigation/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const restoreScrollOnReload = `
(() => {
  const key = "portfolio-scroll-reload";
  const root = document.documentElement;
  const save = () => {
    try {
      sessionStorage.setItem(key, JSON.stringify({ url: location.href, y: window.scrollY }));
    } catch {}
  };
  let saveTimer;
  window.addEventListener("scroll", () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 120);
  }, { passive: true });
  window.addEventListener("pagehide", save);

  const navigation = performance.getEntriesByType("navigation")[0];
  if (!navigation || navigation.type !== "reload") return;

  let savedY = null;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    sessionStorage.removeItem(key);
    if (saved && saved.url === location.href && Number.isFinite(saved.y)) savedY = saved.y;
  } catch {}

  let target = null;
  try {
    if (location.hash && location.hash !== "#home") target = decodeURIComponent(location.hash.slice(1));
  } catch {}
  if (savedY === 0 && target) savedY = null;
  if (!(savedY > 0) && !target) return;

  root.setAttribute("data-restoring-scroll", "");
  history.scrollRestoration = "manual";
  const restore = () => {
    let y = savedY;
    if (y === null && target) {
      const element = document.getElementById(target);
      if (element) {
        const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
        y = element.getBoundingClientRect().top + window.scrollY - padding;
      }
    }
    if (y !== null) window.scrollTo({ top: y, behavior: "instant" });
  };
  const finish = () => {
    restore();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      restore();
      history.scrollRestoration = "auto";
      root.removeAttribute("data-restoring-scroll");
      window.dispatchEvent(new Event("portfolio-scroll-restored"));
    }));
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", restore, { once: true });
  } else {
    restore();
  }
  if (document.readyState === "complete") finish();
  else window.addEventListener("pageshow", finish, { once: true });
})();
`;

export const metadata: Metadata = {
  title: "Walter Neto | Software Developer",
  description:
    "Portfólio de Walter Neto: desenvolvimento de sistemas, projetos e trajetória em tecnologia.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" className={manrope.variable} suppressHydrationWarning>
      <head>
        <style>{`html[data-restoring-scroll] { background: #080a0f; scroll-behavior: auto !important; } html[data-restoring-scroll] body { opacity: 0 !important; pointer-events: none; }`}</style>
        <script dangerouslySetInnerHTML={{ __html: restoreScrollOnReload }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

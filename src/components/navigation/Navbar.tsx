"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["Início", "#home"],
  ["Sobre", "#sobre"],
  ["Tecnologias", "#tecnologias"],
  ["Projetos", "#projetos"],
  ["Trajetória", "#formacao"],
  ["Contato", "#contato"],
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [hoverPill, setHoverPill] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  function movePill(element: HTMLAnchorElement) {
    const parent = linksRef.current;
    if (!parent) return;
    const link = element.getBoundingClientRect();
    const bounds = parent.getBoundingClientRect();
    setHoverPill({ left: link.left - bounds.left, top: link.top - bounds.top, width: link.width, height: link.height });
  }

  useEffect(() => {
    const sections = links.map(([, href]) => ({
      href,
      element: document.getElementById(href.slice(1)),
    }));
    let frame = 0;
    let measureFrame = 0;
    let offset = 100;
    let pageHeight = 0;
    let viewportHeight = 0;
    let positions: { href: string; top: number }[] = [];
    let currentSection = "#home";

    function measureSections() {
      measureFrame = 0;
      const scrollTop = window.scrollY;
      offset = (headerRef.current?.offsetHeight ?? 80) + 24;
      pageHeight = document.documentElement.scrollHeight;
      viewportHeight = window.innerHeight;
      positions = sections.flatMap(({ href, element }) =>
        element ? [{ href, top: element.getBoundingClientRect().top + scrollTop }] : [],
      );
      scheduleUpdate();
    }

    function updateSection() {
      frame = 0;
      const scrollTop = window.scrollY;
      let current: string = "#home";
      for (const { href, top } of positions) {
        if (top <= scrollTop + offset) current = href;
      }
      if (scrollTop + viewportHeight >= pageHeight - 2) {
        current = "#contato";
      }
      if (current !== currentSection) {
        currentSection = current;
        setActiveSection(current);
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    function scheduleMeasure() {
      if (!measureFrame) measureFrame = window.requestAnimationFrame(measureSections);
    }

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    sections.forEach(({ element }) => { if (element) resizeObserver.observe(element); });
    if (headerRef.current) resizeObserver.observe(headerRef.current);
    scheduleMeasure();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("load", scheduleMeasure);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(measureFrame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointer(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 681px)");
    function handleViewport(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleViewport);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleViewport);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function navigateToSection(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    closeMenu();
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    window.dispatchEvent(new CustomEvent("portfolio-scroll-to-section", {
      detail: { id: href.slice(1) },
    }));
  }

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="nav-wrap" aria-label="Navegação principal">
        <button
          ref={toggleRef}
          className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          id="primary-navigation"
          ref={linksRef}
          onPointerLeave={() => setHoverPill(null)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHoverPill(null); }}
        >
          <span className="nav-hover-pill" aria-hidden="true" style={hoverPill ?? undefined} data-visible={Boolean(hoverPill)} />
          {links.map(([label, href]) => (
            <a
              href={href}
              key={href}
              aria-current={activeSection === href ? "location" : undefined}
              onPointerEnter={(event) => movePill(event.currentTarget)}
              onFocus={(event) => movePill(event.currentTarget)}
              onClick={(event) => navigateToSection(event, href)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

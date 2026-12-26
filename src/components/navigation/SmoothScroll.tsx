"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    let lenis: Lenis | null = null;
    let navigationTween: gsap.core.Animation | null = null;

    function cancelNavigation() {
      navigationTween?.kill();
      navigationTween = null;
    }

    function configureScroll() {
      cleanup?.();
      cleanup = undefined;
      lenis = null;
      if (reducedMotion.matches) return;

      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        stopInertiaOnNavigate: true,
        virtualScroll: (data) => {
          if (data.event.type !== "wheel" || data.event.ctrlKey || data.deltaY === 0) return true;
          const descending = data.deltaY > 0;
          const viewport = window.innerHeight;
          const position = viewport * 0.55;
          const clamp = (value: number) => Math.max(0, Math.min(1, value));
          const smooth = (value: number) => value * value * (3 - 2 * value);
          let strength = 0;

          for (const id of ["projetos", "formacao"]) {
            if (id === "projetos" && !descending) continue;
            const section = document.getElementById(id);
            if (!section) continue;
            const bounds = section.getBoundingClientRect();
            if (id === "formacao") {
              if (position >= bounds.top && position <= bounds.bottom) strength = Math.max(strength, 0.90);
              continue;
            }
            const progress = (descending ? position - bounds.top : bounds.bottom - position) / Math.max(1, bounds.height);
            const slowdown = smooth(clamp((progress - 0.5) / 0.4));
            const distancePastSection = descending ? position - bounds.bottom : bounds.top - position;
            const recovery = smooth(clamp(distancePastSection / (viewport * 0.2)));
            strength = Math.max(strength, 0.92 * slowdown * (1 - recovery));
          }

          data.deltaY *= 1 - strength;
          return true;
        },
      });

      const scrollInstance = lenis;
      const tick = (time: number) => scrollInstance.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        lenis = null;
      };
    }

    function scrollToSection(event: Event) {
      const { id } = (event as CustomEvent<{ id: string }>).detail;
      const target = document.getElementById(id);
      if (!target) return;
      cancelNavigation();

      if (lenis && id === "formacao") {
        const projects = document.getElementById("projetos");
        const projectsBounds = projects?.getBoundingClientRect();
        const journeyBounds = target.getBoundingClientRect();
        const start = window.scrollY;
        const limit = document.documentElement.scrollHeight - window.innerHeight;
        const destination = Math.max(0, Math.min(limit, start + journeyBounds.bottom - window.innerHeight));
        const slowdownStart = projectsBounds
          ? start + projectsBounds.top + projectsBounds.height / 2 - window.innerHeight * 0.55
          : start + journeyBounds.top;
        const slowdownEnd = start + journeyBounds.bottom - window.innerHeight * 0.55;
        const points = [start, ...[slowdownStart, slowdownEnd]
          .filter((point) => point > Math.min(start, destination) && point < Math.max(start, destination))
          .sort((a, b) => start < destination ? a - b : b - a), destination];
        const position = { y: window.scrollY };
        const navigation = gsap.timeline({
          onUpdate: () => lenis?.scrollTo(position.y, { immediate: true, force: true }),
          onComplete: () => { navigationTween = null; },
        });
        for (let index = 1; index < points.length; index++) {
          const from = points[index - 1];
          const to = points[index];
          const midpoint = (from + to) / 2;
          const slowed = midpoint >= slowdownStart && midpoint <= slowdownEnd;
          navigation.to(position, {
            y: to,
            duration: Math.abs(to - from) / (slowed ? 100 : 1000),
            ease: "none",
          });
        }
        navigationTween = navigation;
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, {
          duration: 2.2,
          easing: (progress) => progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2,
        });
      } else {
        target.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
      }
    }

    if (document.documentElement.hasAttribute("data-restoring-scroll")) {
      window.addEventListener("portfolio-scroll-restored", configureScroll, { once: true });
    } else {
      configureScroll();
    }
    window.addEventListener("portfolio-scroll-to-section", scrollToSection);
    window.addEventListener("wheel", cancelNavigation, { passive: true });
    window.addEventListener("touchstart", cancelNavigation, { passive: true });
    reducedMotion.addEventListener("change", configureScroll);
    return () => {
      window.removeEventListener("portfolio-scroll-restored", configureScroll);
      window.removeEventListener("portfolio-scroll-to-section", scrollToSection);
      window.removeEventListener("wheel", cancelNavigation);
      window.removeEventListener("touchstart", cancelNavigation);
      reducedMotion.removeEventListener("change", configureScroll);
      cancelNavigation();
      cleanup?.();
    };
  }, []);

  return null;
}

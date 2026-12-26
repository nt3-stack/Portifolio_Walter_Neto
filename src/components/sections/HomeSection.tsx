"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { smoothTitleMotion } from "@/lib/animations/smoothTitleMotion";

export function HomeSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      timeline
        .from(".hero-label", {
          opacity: 0,
          y: 15,
          duration: 0.5,
        })
        .from(
          ".hero-title",
          {
            opacity: 0,
            duration: 1.6,
            ease: smoothTitleMotion,
          },
          "-=0.2",
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 15,
            duration: 0.8,
          },
          "-=0.5",
        );

      const section = container.current;
      if (!section) return;

      let readyToReplay = true;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio < 0.15) {
            readyToReplay = true;
          } else if (entry.intersectionRatio >= 0.5 && readyToReplay) {
            readyToReplay = false;
            timeline.restart();
          }
        },
        { threshold: [0, 0.15, 0.5] },
      );

      observer.observe(section);
      return () => observer.disconnect();
    },
    { scope: container },
  );

  return (
    <section className="hero section-shell" id="home" ref={container}>
      <div className="hero-ambient" aria-hidden="true">
        <div className="hero-ambient__glow" />
        <div className="hero-ambient__line" />
        <div className="hero-ambient__vignette" />
      </div>

      <div className="hero-content">
        <span className="hero-label">Software Developer</span>

        <h1 className="hero-title">Walter Neto</h1>

        <p className="hero-description">
          Transformando ideias em soluções digitais através da tecnologia.
        </p>
      </div>

    </section>
  );
}

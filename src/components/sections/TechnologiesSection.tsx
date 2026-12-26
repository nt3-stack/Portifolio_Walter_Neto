"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { useSectionEntrance } from "@/lib/animations/useSectionEntrance";

const categories = {
  "Front-end": [
    ["HTML5", "html5/html5-original.svg"],
    ["CSS3", "css3/css3-original.svg"],
    ["JavaScript", "javascript/javascript-original.svg"],
    ["TypeScript", "typescript/typescript-original.svg"],
    ["React", "react/react-original.svg"],
    ["Next.js", "nextjs/nextjs-original.svg"],
    ["Tailwind CSS", "tailwindcss/tailwindcss-original.svg"],
  ],
  Programação: [
    ["Python", "python/python-original.svg"],
    ["Java", "java/java-original.svg"],
    ["PHP", "php/php-original.svg"],
    ["C", "c/c-original.svg"],
  ],
  "Carreira de dados": [
    ["MySQL", "mysql/mysql-original.svg"],
    ["SQL", "azuresqldatabase/azuresqldatabase-original.svg"],
  ],
  Ferramentas: [
    ["Git", "git/git-original.svg"],
    ["Pacote Office", "office"],
  ],
  Hardware: [
    ["Arduino", "arduino/arduino-original.svg"],
    ["Sensores", "sensor"],
  ],
} as const;

type CategoryName = keyof typeof categories;

function OfficeMark() {
  return (
    <svg className="technology-logo technology-logo--office" viewBox="0 0 48 48" role="img" aria-label="Microsoft Office">
      <path fill="#F25022" d="M5 11.5 22 5v38L5 36.5z" />
      <path fill="#FFB900" d="m23 5 20 5.5v27L23 43z" />
      <path fill="#7FBA00" d="M23 17h12v14H23z" />
      <path fill="#00A4EF" d="M5 11.5 23 17v14L5 36.5z" />
      <path fill="#F25022" d="M23 17h12v14H23z" opacity=".86" />
    </svg>
  );
}

function SensorMark() {
  return (
    <svg className="technology-logo" viewBox="0 0 48 48" role="img" aria-label="Sensores">
      <circle cx="24" cy="24" r="4" fill="currentColor" />
      <path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18M9 9a21 21 0 0 0 0 30M39 9a21 21 0 0 1 0 30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function TechnologiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryName | null>(null);
  const [replay, setReplay] = useState(0);

  useSectionEntrance(sectionRef, [
    { selector: ".technology-explorer", x: 38, y: 0 },
  ]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const title = sectionRef.current?.querySelector(".technology-section__title");
      if (!title) return;

      const introElements = sectionRef.current?.querySelectorAll<HTMLElement>(
        ".technology-section__eyebrow, .technology-title-line__text, .technology-section__description",
      );
      if (!introElements?.length) return;

      gsap.set(introElements, { autoAlpha: 0 });
      const intro = gsap.timeline({ paused: true });
      intro
        .to(".technology-section__eyebrow", { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" })
        .to(".technology-title-line__text", {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.48,
          stagger: 0.12,
          ease: "sine.inOut",
          force3D: true,
          onStart: () => gsap.set(".technology-title-line__text", { willChange: "transform, opacity" }),
          onComplete: () => gsap.set(".technology-title-line__text", { clearProps: "willChange" }),
        }, "-=0.2")
        .to(".technology-section__description", { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.35");

      gsap.set(".technology-section__eyebrow", { y: 15 });
      gsap.set(".technology-title-line__text", { yPercent: 100 });
      gsap.set(".technology-section__description", { y: 8 });

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (entry.target === title) intro.restart();
            }
          }
        },
        { rootMargin: "-80px 0px -12% 0px" },
      );
      observer.observe(title);
      return () => observer.disconnect();
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      if (!activeCategory || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const items = sectionRef.current?.querySelectorAll<HTMLElement>(".technology-item");
      if (!items?.length) return;
      gsap.fromTo(items, { autoAlpha: 0, scale: 0.18 }, {
        autoAlpha: 1, scale: 1, duration: 0.72, stagger: 0.11,
        ease: "back.out(1.65)", transformOrigin: "center center",
      });
    },
    { scope: sectionRef, dependencies: [activeCategory, replay], revertOnUpdate: true },
  );

  function selectCategory(category: CategoryName) {
    setActiveCategory(category);
    setReplay((current) => current + 1);
  }

  return (
    <section className="technology-section" id="tecnologias" ref={sectionRef}>
      <div
        aria-hidden="true"
        className="technology-section__glow"
      />

      <div className="technology-section__layout">
        <div className="section-heading technology-section__intro">
          <span className="technology-section__eyebrow">
            02 / Tecnologias
          </span>

          <h2 className="technology-section__title" style={{ letterSpacing: "-0.01em" }}>
            <span className="block overflow-hidden"><span className="technology-title-line__text block">Tecnologias que</span></span>
            {" "}
            <span className="block overflow-hidden"><span className="technology-title-line__text block">transformam ideias.</span></span>
          </h2>

          <p className="technology-section__description">
            Conhecimentos e ferramentas que utilizo nos meus estudos e projetos
            para desenvolver soluções digitais, explorar novas possibilidades e
            transformar desafios em projetos reais.
          </p>
        </div>

        <div className="technology-explorer">
          <div className="technology-explorer__content">
            <span className="technology-explorer__eyebrow">
              Explorador de tecnologias
            </span>

            <h3 className="technology-explorer__title">Minhas ferramentas</h3>

            <p className="technology-explorer__description">
              Selecione uma categoria para conhecer as tecnologias.
            </p>

            <div className="technology-explorer__divider" />

            <div className="technology-category-grid" aria-label="Categorias de tecnologias">
              {(Object.keys(categories) as CategoryName[]).map((category) => (
                <button
                  className={`category-button ${activeCategory === category ? "is-active" : ""}`}
                  type="button"
                  key={category}
                  aria-pressed={activeCategory === category}
                  onClick={() => selectCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="technology-results" aria-live="polite">
              {activeCategory ? (
                <>
                  <div className="technology-results__heading">
                    <span>Tecnologias</span>
                    <span>{activeCategory}</span>
                  </div>

                  <div className="technology-results__grid">
                    {categories[activeCategory].map(([name, icon]) => (
                      <div className="technology-item" key={name} title={name}>
                        {icon === "office" ? (
                          <OfficeMark />
                        ) : icon === "sensor" ? (
                          <SensorMark />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            className="technology-logo"
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`}
                            alt={`Logo ${name}`}
                            loading="lazy"
                          />
                        )}
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="technology-results__empty">
                  <p>Selecione uma categoria para explorar minhas tecnologias.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

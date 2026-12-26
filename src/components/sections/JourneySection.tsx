"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

const milestones = [
  {
    label: "Concluído",
    title: "Técnico em Desenvolvimento de Sistemas",
    place: "SENAI",
    text: "Formação técnica com projetos práticos em programação, banco de dados, web e Arduino.",
  },
  {
    label: "Em andamento",
    title: "Engenharia de Software",
    place: "UCSAL",
    text: "Graduação em andamento.",
  },
  {
    label: "Experiência prática",
    title: "Auxiliar operacional",
    place: "Negócio familiar",
    text: "Atendimento ao público, organização e controle de estoque, recebimento de mercadorias e apoio às rotinas operacionais da bomboniere.",
  },
];

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heading = sectionRef.current?.querySelector(".section-heading");
    if (heading) {
      gsap.fromTo(heading, { autoAlpha: 0, x: -25 }, {
        autoAlpha: 1, x: 0, duration: 1.5, ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: heading, start: "top 86%", end: "bottom top", toggleActions: "restart reset restart reset" },
      });
    }
    const timeline = sectionRef.current?.querySelector(".timeline");
    if (!timeline) return;

    gsap.fromTo(".timeline__progress", { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: timeline, start: "top 80%", end: "bottom 75%", scrub: true },
    });

    timeline.querySelectorAll(".timeline-item").forEach((item) => {
      const content = item.querySelector(".timeline-item__content");
      const marker = item.querySelector(".timeline-item__marker span");
      gsap.timeline({
        scrollTrigger: { trigger: item, start: "top 85%", toggleActions: "play none none reverse" },
      })
        .fromTo(content, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.75, ease: "power2.out" })
        .to(marker, { borderColor: "#4778FF", boxShadow: "0 0 18px rgba(1, 68, 253, 0.5)", duration: 0.5 }, 0);
    });
  }, { scope: sectionRef });

  return (
    <section className="section section--journey" id="formacao" ref={sectionRef}>
      <div className="section-inner journey-layout">
        <div className="section-heading">
          <p className="eyebrow">04 / Trajetória</p>
          <h2>Aprendizado em <span>movimento.</span></h2>
          <p className="section-lead">Formação e experiências que continuam construindo meu caminho em tecnologia.</p>
        </div>
        <div className="timeline">
          <div className="timeline__progress" aria-hidden="true" />
          {milestones.map((item, index) => (
            <article className="timeline-item" key={item.title}>
              <div className="timeline-item__marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="timeline-item__content">
                <p className="eyebrow">{item.label}</p>
                <h3>{item.title}</h3>
                <p className="timeline-item__place">{item.place}</p>
                <p className="timeline-item__description">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}



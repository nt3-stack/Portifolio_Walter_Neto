"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";

const projects = [
  {
    number: "01",
    title: "Sistema de Gestão para Bomboniere",
    type: "Sistema web",
    tags: ["HTML", "CSS", "JavaScript"],
    description:
      "Ferramenta criada para um negócio familiar, com controle de estoque, alertas de validade, fiado, faturamento, pedidos e backup de dados.",
    image: "/projects/bomboniere.png",
    enlargedImage: "/projects/bomboniere-ampliada.png",
    imageWidth: 1600,
    imageHeight: 771,
  },
  {
    number: "02",
    title: "VK iPhones Premium",
    type: "E-commerce",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "Projeto em desenvolvimento para revenda de iPhones, com identidade visual própria e uma experiência de navegação premium.",
    image: "/projects/vk-iphones.png",
    enlargedImage: "/projects/vk-iphones-ampliada.png",
    imageWidth: 1581,
    imageHeight: 768,
  },
];

function ProjectPhoto({ project }: { project: (typeof projects)[number] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingRef = useRef(false);
  const titleId = `project-image-title-${project.number}`;

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    closingRef.current = false;
    dialog.showModal();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.animate(
        [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "scale(1)" }],
        { duration: 240, easing: "ease-out" },
      );
    }
  }

  function closeDialog() {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;
    closingRef.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    const animation = dialog.animate(
      [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(0.97)" }],
      { duration: 160, easing: "ease-in" },
    );
    animation.finished.then(() => dialog.close(), () => dialog.close());
  }

  return (
    <div className="project-card__photo">
      <button
        type="button"
        className="project-card__photo-button"
        aria-label={`Ampliar imagem de ${project.title}`}
        onClick={openDialog}
      >
        <Image
          src={project.image}
          alt={`Captura de tela de ${project.title}`}
          width={project.imageWidth}
          height={project.imageHeight}
          unoptimized
        />
        <span className="project-card__expand" aria-hidden="true">Ampliar imagem ↗</span>
      </button>
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        className="project-preview"
        style={{
          position: "fixed", inset: 0, margin: "auto", width: "min(880px, 88vw)",
          maxWidth: "calc(100vw - 24px)", maxHeight: "calc(100dvh - 24px)",
          padding: "16px", overflow: "auto", border: "1px solid #304477",
          borderRadius: "18px", background: "#0d111b", color: "#ffffff",
          boxShadow: "0 20px 65px rgba(0,0,0,0.55)",
        }}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={() => { closingRef.current = false; }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div style={{ position: "relative", display: "grid", placeItems: "center", minHeight: 40, padding: "0 44px", marginBottom: 12 }}>
          <h2 id={titleId} style={{ margin: 0, textAlign: "center", fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.3 }}>{project.title}</h2>
          <button
            type="button"
            aria-label="Fechar imagem"
            onClick={closeDialog}
            style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", display: "grid", placeItems: "center", width: 36, height: 36, borderRadius: "50%", border: "1px solid #4261a4", background: "#111a2c", color: "white", fontSize: 24, lineHeight: 1, cursor: "pointer" }}
          >×</button>
        </div>
        <Image
          src={project.enlargedImage}
          alt={`Captura ampliada de ${project.title}`}
          width={3200}
          height={Math.round(3200 * project.imageHeight / project.imageWidth)}
          style={{ display: "block", width: "100%", height: "auto", maxHeight: "68dvh", objectFit: "contain", margin: "0 auto", borderRadius: 10 }}
          unoptimized
        />
      </dialog>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function repeatOnScroll(element: Element, start: string, animation: gsap.core.Tween) {
      ScrollTrigger.create({
        trigger: element,
        start,
        end: "bottom top",
        onEnter: () => animation.restart(),
        onEnterBack: () => animation.restart(),
        onLeave: () => animation.pause(0),
        onLeaveBack: () => animation.pause(0),
      });
    }
    sectionRef.current?.querySelectorAll(".section-heading, .project-card").forEach((element) => {
      const heading = element.classList.contains("section-heading");
      const animation = gsap.fromTo(element, { autoAlpha: 0, x: heading ? -25 : 0, y: heading ? 0 : 20 }, {
        autoAlpha: 1, x: 0, y: 0, duration: 0.75, ease: "power2.out",
        paused: true,
        onComplete: () => gsap.set(element, { clearProps: "transform" }),
      });
      repeatOnScroll(element, "top 86%", animation);
    });
    sectionRef.current?.querySelectorAll(".project-card__photo-button img").forEach((image) => {
      const animation = gsap.fromTo(image, { opacity: 0, scale: 1.08 }, {
        opacity: 1, scale: 1, duration: 0.95, ease: "power2.out", paused: true,
        onComplete: () => gsap.set(image, { clearProps: "opacity,transform" }),
      });
      repeatOnScroll(image, "top 88%", animation);
    });
  }, { scope: sectionRef });

  return (
    <section className="section section--projects" id="projetos" ref={sectionRef}>
      <div className="section-inner">
        <div className="section-heading section-heading--row">
          <div>
            <p className="eyebrow">03 / Projetos</p>
            <h2>Ideias que viraram <span>soluções.</span></h2>
          </div>
          <a className="text-link" href="https://github.com/nt3-stack" target="_blank" rel="noreferrer">
            Ver GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <ProjectPhoto project={project} />
              <div className="project-card__body">
                <p className="eyebrow">Projeto {project.number} / {project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const title = sectionRef.current?.querySelector(".about-intro__title");
      if (!title) return;

      const timeline = gsap.timeline({ paused: true });
      timeline
        .from(".about-intro__label", { opacity: 0, y: 8, duration: 0.4, ease: "power1.out" })
        .from(".about-intro__title", { opacity: 0, duration: 1.2, ease: "sine.inOut" }, "-=0.15")
        .from(".about-intro__details", { opacity: 0, duration: 0.65, ease: "power1.out" }, "-=0.45");

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) timeline.restart();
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
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const title = sectionRef.current?.querySelector(".about-panel__title");
      if (!title) return;

      const timeline = gsap.timeline({ paused: true });
      timeline
        .from(".about-panel__label", { opacity: 0, duration: 0.4, ease: "power1.out" })
        .from(".about-panel__title", { opacity: 0, duration: 1.2, ease: "sine.inOut" }, "-=0.15")
        .from(".about-panel__description", { opacity: 0, duration: 0.65, ease: "power1.out" }, "-=0.45")
        .from(".about-feature", { opacity: 0, duration: 0.65, stagger: 0.15, ease: "power1.out" }, "-=0.3");

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) timeline.restart();
        },
        { rootMargin: "-80px 0px -12% 0px" },
      );

      observer.observe(title);
      return () => observer.disconnect();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080A0F] px-6 pt-14 pb-28 text-white md:px-12 md:pt-16 md:pb-32 lg:px-20 lg:pt-16 lg:pb-36"
    >
      {/* Iluminação de fundo */}
      <div
        aria-hidden="true"
        className="about-section__glow"
      />

      <div className="relative mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-12">
        {/* Apresentação */}
        <div className="about-intro max-w-xl lg:flex lg:flex-col lg:justify-center">
          <span className="about-intro__label inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0144FD]">
            01 / Sobre mim
          </span>

          <h2 className="about-intro__title mt-5 text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-4xl md:text-[44px]">
            Mais do que
            <br />
            escrever código,
            <br />
            <span className="text-white/65">criar soluções.</span>
          </h2>

          <div className="about-intro__details mt-5 space-y-4 text-sm leading-6 text-[#A1A7B5] md:text-base md:leading-7">
            <p>
              Sou Walter Neto, estudante de <strong className="font-semibold text-white/85">Engenharia de Software</strong> e Técnico em
              Desenvolvimento de Sistemas, interessado em transformar problemas
              reais em soluções tecnológicas.
            </p>

            <p>
              Minha trajetória no desenvolvimento de software é construída
              através dos estudos e da prática. Busco compreender os desafios,
              estruturar soluções e <strong className="font-semibold text-white/85">desenvolver sistemas</strong> que tenham utilidade
              no mundo real.
            </p>

            <p>
              Tenho especial interesse na integração entre desenvolvimento de
              software e <strong className="font-semibold text-white/85">inteligência artificial</strong>, explorando novas
              possibilidades para criar aplicações cada vez mais inteligentes e
              eficientes.
            </p>
          </div>

          {/* Formação resumida */}
          <div className="mt-7 flex flex-col gap-4 border-l border-[#0144FD]/50 pl-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0144FD]">
                Formação acadêmica
              </span>

              <p className="mt-2 text-sm font-medium text-white">
                Engenharia de Software
              </p>

              <p className="mt-1 text-[13px] text-[#A1A7B5]">
                Universidade Católica do Salvador <span className="font-semibold text-[#4778FF]">(UCSAL)</span>
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-white">
                Técnico em Desenvolvimento de Sistemas
              </p>

              <p className="mt-1 text-[13px] font-semibold text-[#4778FF]">SENAI</p>
            </div>
          </div>
        </div>

        {/* Painel de identidade profissional */}
        <div className="relative">
          <div
            className="about-panel relative h-full overflow-hidden rounded-[24px] border border-white/[0.09] shadow-2xl shadow-black/30"
            style={{ backgroundColor: "#0D111B", backgroundImage: "none" }}
          >
            {/* Cabeçalho */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="about-panel__label text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0144FD]">
                  Perfil profissional
                </span>

                <h3 className="about-panel__title mt-2 text-xl font-semibold tracking-tight text-white sm:text-3xl">
                  Minha visão
                </h3>
              </div>

            </div>

            <p className="about-panel__description mt-5 max-w-lg text-sm leading-6 text-[#A1A7B5]">
              Conhecimento, criatividade e tecnologia trabalhando juntos para
              transformar ideias em soluções.
            </p>

            <div className="my-5 h-px bg-white/[0.08]" />

            {/* Desenvolvimento de software */}
            <div className="about-feature flex items-center py-6">

              <div>
                <h4 className="text-base font-semibold text-white">
                  Desenvolvimento de Software
                </h4>

                <p className="mt-1.5 text-sm leading-6 text-[#A1A7B5]">
                  Construção de aplicações, desenvolvimento de sistemas e
                  criação de soluções para problemas do cotidiano.
                </p>
              </div>
            </div>

            <div className="h-px bg-white/[0.07]" />

            {/* Inteligência artificial */}
            <div className="about-feature flex items-center py-6">

              <div>
                <h4 className="text-base font-semibold text-white">
                  Inteligência Artificial
                </h4>

                <p className="mt-1.5 text-sm leading-6 text-[#A1A7B5]">
                  Interesse em integrar IA ao desenvolvimento de aplicações e
                  explorar novas possibilidades tecnológicas.
                </p>
              </div>
            </div>

            <div className="h-px bg-white/[0.07]" />

            {/* Tecnologia com propósito */}
            <div className="about-feature flex items-center py-6">

              <div>
                <h4 className="text-base font-semibold text-white">
                  Tecnologia com propósito
                </h4>

                <p className="mt-1.5 text-sm leading-6 text-[#A1A7B5]">
                  Acredito na tecnologia como ferramenta para simplificar
                  processos, resolver desafios e gerar resultados concretos.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

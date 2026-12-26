"use client";

import { useRef, useState, type PointerEvent } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

const contacts = [
  { label: "E-mail", value: "wmneto08@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=wmneto08%40gmail.com" },
  { label: "WhatsApp", value: "(71) 9 8482-4906", href: "https://wa.me/5571984824906" },
  { label: "LinkedIn", value: "walter-neto-aa74b934b", href: "https://www.linkedin.com/in/walter-neto-aa74b934b" },
  { label: "GitHub", value: "github.com/nt3-stack", href: "https://github.com/nt3-stack" },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [titleActive, setTitleActive] = useState(false);

  function setRevealOrigin(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--reveal-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--reveal-y", `${event.clientY - bounds.top}px`);
  }

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = sectionRef.current?.querySelectorAll(".contact-card");
    if (cards?.length) {
      gsap.fromTo(cards, { y: 16, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, ease: "power2.out",
        scrollTrigger: { trigger: ".contact-grid", start: "top 88%", end: "bottom 12%", toggleActions: "restart reset restart reset" },
      });
    }
    const title = sectionRef.current?.querySelector("h2");
    const accent = title?.querySelector("span");
    if (!title || !accent) return;

    gsap.timeline({
      scrollTrigger: { trigger: title, start: "top 86%", end: "bottom top", toggleActions: "restart reset restart reset" },
    })
      .fromTo(title, { clipPath: "inset(0 100% 0 0)", autoAlpha: 0 }, {
        clipPath: "inset(0 0% 0 0)", autoAlpha: 1, duration: 1.5, ease: "power2.inOut",
      })
      .fromTo(accent, { color: "#a1a7b5" }, { color: "#0144fd", duration: 1.2, ease: "power2.out" }, 0.2);
  }, { scope: sectionRef });

  return (
    <section className="section section--contact" id="contato" ref={sectionRef}>
      <div className="section-inner contact-layout">
        <div className="contact-callout" style={{ textAlign: "left" }}>
          <p className="eyebrow" style={{ color: "#0144FD" }}>05 / Contato</p>
          <div
            className="contact-title-reveal"
            style={{ display: "grid", alignItems: "center" }}
            onPointerEnter={(event) => { setRevealOrigin(event); if (event.pointerType === "mouse") setTitleActive(true); }}
            onPointerMove={setRevealOrigin}
            onPointerLeave={() => setTitleActive(false)}
            onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setTitleActive(true); }}
            onBlur={() => setTitleActive(false)}
            tabIndex={0}
          >
            <div className="contact-title-reveal__original" style={{ gridArea: "1 / 1", opacity: titleActive ? 0 : 1, transition: "opacity 0.35s ease" }}>
              <h2 style={{ marginInline: 0 }}>Vamos construir algo <span>que faça sentido.</span></h2>
            </div>
            <h2 className="contact-title-reveal__alternate" style={{ gridArea: "1 / 1", opacity: titleActive ? 1 : 0, transition: "opacity 0.35s ease", pointerEvents: "none" }} lang="en" aria-hidden="true">Making good shit only if the pay<span style={{ color: "#0144FD" }}>check is equally good.</span></h2>
            <div
              className="contact-title-reveal__circle"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "var(--reveal-x, 50%)",
                top: "var(--reveal-y, 50%)",
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#0144FD",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                opacity: titleActive ? 1 : 0,
                transition: "left 0.1s ease-out, top 0.1s ease-out, opacity 0.2s ease",
              }}
            />
          </div>
        </div>
        <div className="contact-grid">
          {contacts.map((item) => (
            <a
              className="contact-card"
              href={item.href}
              key={item.label}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

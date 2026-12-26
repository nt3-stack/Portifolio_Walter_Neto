"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import type { RefObject } from "react";

type EntranceTarget = {
  selector: string;
  x?: number;
  y?: number;
};

export function useSectionEntrance(
  scope: RefObject<HTMLElement | null>,
  targets: EntranceTarget[],
) {
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      targets.forEach(({ selector, x = 0, y = 24 }) => {
        const elements = scope.current?.querySelectorAll<HTMLElement>(selector);
        elements?.forEach((element, index) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, x: x * 0.65, y: y * 0.65 },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              duration: 0.75,
              clearProps: "transform,opacity,visibility",
              delay: Math.min(index * 0.06, 0.24),
              ease: "power2.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            },
          );
        });
      });
    },
    { scope },
  );
}

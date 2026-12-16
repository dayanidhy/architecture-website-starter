"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function PageMotion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-line]", { opacity: 0, y: 22, stagger: 0.075, duration: 0.75 })
        .from("[data-hero-image]", { clipPath: "inset(5% 0 0)", opacity: 0.6, duration: 0.95 }, 0.08);

      gsap.utils.toArray("[data-reveal]").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: { trigger: section, start: "top 95%", once: true },
          opacity: 0, y: 24, duration: 0.8, ease: "power2.out",
        });
      });
    });
    return () => media.revert();
  }, []);

  return null;
}

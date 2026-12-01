"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Page-wide GSAP: hero intro, `.reveal` on scroll, `[data-count]` counters. */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(".hero-line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(".hero-fade", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .from(".hero-globe", { scale: 0.7, opacity: 0, duration: 1.6 }, 0);

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }),
      );

      gsap.utils.toArray<HTMLElement>(".parallax").forEach((el) =>
        gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, scrub: true } }),
      );

      // process steps: each top bar fills in turn and marks its step active, looping while on screen
      const steps = gsap.utils.toArray<HTMLElement>(".step");
      const bars = steps.map((s) => s.querySelector(".step-bar"));
      const activate = (i: number) => steps.forEach((s, j) => (s.dataset.active = String(i === j)));
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1,
        scrollTrigger: { trigger: "#process", start: "top 75%", end: "bottom top", toggleActions: "play pause resume pause" },
      });
      tl.set(bars, { scaleX: 0 });
      steps.forEach((_, i) => {
        tl.call(activate, [i]);
        tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: 3, ease: "none" });
      });
      activate(-1);
      gsap.set(bars, { scaleX: 0 });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: Number(el.dataset.count),
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
        });
      });
    });
  });

  return null;
}

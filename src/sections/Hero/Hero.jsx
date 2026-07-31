import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Background from "./Background";
import Content from "./Content";
import ScrollIndicator from "./ScrollIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return undefined;

    const context = gsap.context(() => {
      const background = "[data-hero-background]";
      const beam = "[data-projector-beam]";
      const eyebrow = "[data-hero-eyebrow]";
      const headlineLines = "[data-hero-headline-line]";
      const description = "[data-hero-description]";
      const button = "[data-hero-button]";
      const scrollIndicator = "[data-scroll-indicator]";
      const grain = "[data-film-grain]";

      gsap.set(background, { scale: 1.05 });
      gsap.set(beam, { autoAlpha: 0 });
      gsap.set([eyebrow, headlineLines], { autoAlpha: 0, y: 40 });
      gsap.set(description, { autoAlpha: 0, y: 16 });
      gsap.set(button, { autoAlpha: 0, scale: 0.9 });
      gsap.set(scrollIndicator, { autoAlpha: 0 });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(background, { scale: 1, duration: 4 }, 0.3)
        .to(beam, { autoAlpha: 1, duration: 1.4 }, 0.5)
        .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.8)
        .to(
          headlineLines,
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.16 },
          1,
        )
        .to(description, { autoAlpha: 1, y: 0, duration: 0.7 }, 1.5)
        .to(button, { autoAlpha: 1, scale: 1, duration: 0.6 }, 1.8)
        .to(scrollIndicator, { autoAlpha: 1, duration: 0.6 }, 2.2);

      gsap.to(grain, {
        backgroundPosition: "80px -60px",
        duration: 0.45,
        ease: "steps(2)",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(background, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-content]", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(beam, {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "35% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => context.revert();
  }, []);

  function scrollToMovies() {
    document.getElementById("featured-movie")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section ref={heroRef} className="relative h-screen overflow-hidden">
      <Background />
      <Content onExploreMovies={scrollToMovies} />
      <ScrollIndicator />
    </section>
  );
}

import { useEffect } from "react";

export function useScrollEffects(dependency) {
  useEffect(() => {
    const revealItems = document.querySelectorAll(
      ".reveal-on-scroll, .service-card, .accent-panel, .contact-form, .contact-card, .subsection-grid article, .capability-detail, .project-card"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      document.querySelectorAll(".parallax-card img, .section-image img, .parallax-layer").forEach((element) => {
        const parent = element.parentElement || element;
        const rect = parent.getBoundingClientRect();
        const midpoint = rect.top + rect.height / 2 - window.innerHeight / 2;
        const offset = Math.max(-34, Math.min(34, midpoint * -0.045));
        element.style.setProperty("--parallax-y", `${offset}px`);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [dependency]);
}

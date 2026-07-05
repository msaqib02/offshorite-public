import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > 520);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      className={visible ? "back-to-top is-visible" : "back-to-top"}
      type="button"
      onClick={scrollToTop}
      aria-label={t.common.backToTop}
      title={t.common.backToTop}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}

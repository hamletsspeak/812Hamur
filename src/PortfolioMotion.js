import React, { useEffect, useRef, useState } from "react";
import "./portfolio-motion.css";

const sections = [
  ["header", "Главная"],
  ["projects", "Проекты"],
  ["about", "Обо мне"],
  ["contact", "Контакты"],
];

export default function PortfolioMotion() {
  const [activeSection, setActiveSection] = useState("header");
  const backdrop = useRef(null);
  const indicator = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const backgroundLayer = backdrop.current;
    const readingIndicator = indicator.current;
    let frame = null;

    const update = () => {
      frame = null;
      const readingLine = Math.max(100, Math.min(290, window.innerHeight * 0.32));
      let current = sections[0][0];
      sections.forEach(([id]) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= readingLine) current = id;
      });
      setActiveSection((previous) => previous === current ? previous : current);

      const range = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / range));
      readingIndicator?.style.setProperty("--pf-reading-progress", String(progress));

      const offset = reduceMotion.matches ? 0 : -Math.round(progress * (desktop.matches ? 56 : 22));
      backgroundLayer?.style.setProperty("--pf-parallax-offset", `${offset}px`);
      if (!desktop.matches && !reduceMotion.matches) {
        const hero = document.getElementById("header");
        const drift = Math.round(Math.max(0, Math.min(1, window.scrollY / (hero?.offsetHeight || 1))) * 12);
        hero?.style.setProperty("--pf-mobile-duck-offset", `${drift}px`);
      } else {
        document.getElementById("header")?.style.removeProperty("--pf-mobile-duck-offset");
      }
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    root.classList.add("portfolio-scroll-enabled");
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    desktop.addEventListener?.("change", schedule);
    reduceMotion.addEventListener?.("change", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    const main = document.getElementById("main");
    if (main) observer?.observe(main);
    schedule();

    return () => {
      root.classList.remove("portfolio-scroll-enabled");
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener?.("change", schedule);
      reduceMotion.removeEventListener?.("change", schedule);
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const jumpTo = (event, id) => {
    const section = document.getElementById(id);
    if (!section || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const before = section.getAttribute("tabindex");
    if (before === null) {
      section.setAttribute("tabindex", "-1");
      section.addEventListener("blur", () => section.removeAttribute("tabindex"), { once: true });
    }
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: "start" });
    setActiveSection(id);
  };

  return (
    <>
      <div className="pf-motion-backdrop" ref={backdrop} aria-hidden="true" />
      <div className="pf-motion-meter" ref={indicator} aria-hidden="true"><span /></div>
      <nav className="pf-motion-rail" aria-label="Разделы портфолио">
        <ol>
          {sections.map(([id, label], index) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={(event) => jumpTo(event, id)}>
                <span aria-hidden="true" className="pf-motion-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="pf-motion-label">{label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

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
    const main = document.getElementById("main");
    const hasViewTimeline = window.CSS?.supports?.("animation-timeline: view()") &&
      window.CSS.supports("animation-range: entry 0% cover 42%");
    const seenArt = new Set();
    const artObserver = !hasViewTimeline && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          if (!reduceMotion.matches) target.classList.add("pf-art-arrived");
          artObserver.unobserve(target);
        }
      }, { threshold: 0.18 })
      : null;
    const watchArt = () => {
      if (!artObserver || !main) return;
      main.querySelectorAll(".pc-exhibit").forEach((art) => {
        if (seenArt.has(art)) return;
        seenArt.add(art);
        artObserver.observe(art);
      });
    };
    let frame = null;

    const update = () => {
      frame = null;
      const readingLine = Math.max(100, Math.min(290, window.innerHeight * 0.32));
      let current = sections[0][0];
      let heroTravel = 0;
      sections.forEach(([id]) => {
        const section = document.getElementById(id);
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= readingLine) current = id;
        if (id === "header" && !hasViewTimeline) {
          heroTravel = Math.max(0, Math.min(1, (64 - rect.top) / Math.max(1, rect.height)));
        }
      });
      setActiveSection((previous) => previous === current ? previous : current);

      const range = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / range));
      readingIndicator?.style.setProperty("--pf-reading-progress", String(progress));

      const offset = reduceMotion.matches ? 0 : -Math.round(progress * (desktop.matches ? 56 : 24));
      backgroundLayer?.style.setProperty("--pf-parallax-offset", `${offset}px`);
      backgroundLayer?.style.setProperty("--pf-parallax-near", `${Math.round(offset * 0.46)}px`);
      if (!hasViewTimeline) main?.style.setProperty("--pf-hero-offset", `${reduceMotion.matches ? 0 : Math.round(heroTravel * 18)}px`);
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    root.classList.add("portfolio-scroll-enabled");
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    desktop.addEventListener?.("change", schedule);
    reduceMotion.addEventListener?.("change", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      watchArt();
      schedule();
    }) : null;
    const artMounts = artObserver && typeof MutationObserver !== "undefined" ? new MutationObserver(watchArt) : null;
    if (main) artMounts?.observe(main, { childList: true, subtree: true });
    watchArt();
    if (main) observer?.observe(main);
    schedule();

    return () => {
      root.classList.remove("portfolio-scroll-enabled");
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener?.("change", schedule);
      reduceMotion.removeEventListener?.("change", schedule);
      observer?.disconnect();
      artMounts?.disconnect();
      artObserver?.disconnect();
      seenArt.forEach((art) => art.classList.remove("pf-art-arrived"));
      main?.style.removeProperty("--pf-hero-offset");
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

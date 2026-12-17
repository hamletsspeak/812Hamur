import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import resumePhoto from "./icons/кот.jpg";

const links = [
  ["projects", "Проекты"],
  ["about", "Обо мне"],
  ["contact", "Контакты"],
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const goTo = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    const section = document.getElementById(id);
    if (!section && location.pathname !== "/") {
      navigate("/");
      if (id !== "header") requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      return;
    }
    if (!section) return;
    section.scrollIntoView();
    if (id !== "header") {
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    }
  };

  return (
    <nav className="portfolio-nav" aria-label="Основная навигация">
      <div className="portfolio-nav-inner">
        <a className="portfolio-brand" href="/" onClick={(event) => goTo(event, "header")}>
          <img src={resumePhoto} alt="" width="34" height="34" />
          <span>hamletsspeak</span>
        </a>
        <button ref={menuButton} type="button" className="portfolio-menu-toggle"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen} aria-controls="portfolio-nav-links"
          onClick={() => setMenuOpen((current) => !current)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d={menuOpen ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        <ul id="portfolio-nav-links" className={`portfolio-nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={(event) => goTo(event, id)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

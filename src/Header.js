import React from "react";
import heroSticker from "./icons/anim_duck-v2-mobile.png";
import "./portfolio-design.css";

const technologies = ["React", "TypeScript", "React Native", "Expo"];

export default function Header() {
  return (
    <header id="header" className="pf-hero">
      <div className="pf-shell pf-hero-grid">
        <div className="pf-intro">
          <p className="pf-kicker"><span aria-hidden="true" /> Портфолио · Frontend</p>
          <h1 className="pf-display">Гамлет<br />Урушадзе<span>.</span></h1>
          <p className="pf-lead">Frontend-разработчик. Собираю веб-интерфейсы и мобильные приложения на React и React Native.</p>
          <div className="pf-actions">
            <a className="pf-button pf-button--primary" href="#projects" onClick={(event) => {
              const section = document.getElementById("projects");
              if (section) { event.preventDefault(); section.scrollIntoView(); section.focus({ preventScroll: true }); }
            }}>Смотреть проекты <span aria-hidden="true">↓</span></a>
            <a className="pf-button" href="https://t.me/hamletsspeak" target="_blank" rel="noopener noreferrer">Написать в Telegram <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
          <ul className="pf-stack" aria-label="Основной стек">
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>

        <div className="pf-console" aria-hidden="true">
          <div className="pf-console-bar"><span className="pf-console-lights"><i /><i /><i /></span><span>hamletsspeak / workspace</span></div>
          <div className="pf-console-body">
            <div className="pf-console-lines">
              <span className="pf-console-prompt">~ / frontend</span>
              <strong>От идеи<br /> до интерфейса.</strong>
              <span className="pf-console-note">01 / WEB & MOBILE</span>
            </div>
            <img src={heroSticker} alt="" width="156" height="156" decoding="async" />
          </div>
        </div>
      </div>
    </header>
  );
}

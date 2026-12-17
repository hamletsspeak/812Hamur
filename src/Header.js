import React from "react";
import heroSticker from "./icons/anim_duck-v2-mobile.png";
import "./portfolio-design.css";
import "./portfolio-polish.css";

const technologies = ["React", "TypeScript", "React Native", "Expo"];

export default function Header() {
  return (
    <header id="header" className="pf-hero">
      <div className="pf-shell pf-hero-grid">
        <div className="pf-intro">
          <h1 className="pf-display">Гамлет<br />Урушадзе<span>.</span></h1>
          <p className="pf-lead">Frontend-разработчик. Делаю интерфейсы для веба и мобильных приложений.</p>
          <div className="pf-actions">
            <a className="pf-button pf-button--primary" href="#projects" onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              const section = document.getElementById("projects");
              if (section) { event.preventDefault(); section.scrollIntoView(); section.focus({ preventScroll: true }); }
            }}>Смотреть проекты <span aria-hidden="true">↓</span></a>
            <a className="pf-button" href="https://t.me/hamletsspeak" target="_blank" rel="noopener noreferrer">Написать в Telegram <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
          <ul className="pf-stack" aria-label="Основной стек">
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>

        <figure className="pf-hero-art" aria-hidden="true">
          <div className="pf-hero-plate">
            <svg className="pf-hero-drawing" viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
              <path d="M37 67V37h30m346 0h30v30M37 253v30h30m346 0h30v-30M240 38v244M37 160h405" />
              <ellipse cx="240" cy="164" rx="157" ry="104" />
              <ellipse cx="240" cy="164" rx="121" ry="104" />
              <path d="M102 233h276M102 100h276M240 53l31 35m-31-35-31 35" />
              <path className="pf-hero-drawing-ticks" d="M40 118h10m-10 21h15m-15 42h15m-15 21h10m390-84h-10m10 21h-15m15 42h-15m15 21h-10" />
            </svg>
            <img className="pf-hero-duck" src={heroSticker} data-pf-depth alt="" width="156" height="156" decoding="async" />
            <span className="pf-hero-index">H / 01</span>
            <span className="pf-hero-plate-mark">✦</span>
          </div>
          <figcaption><span>Рабочий стол</span><span>hamletsspeak</span></figcaption>
        </figure>
      </div>
    </header>
  );
}

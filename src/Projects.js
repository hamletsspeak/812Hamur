import React from "react";
import cases from "./data/featuredProjects.json";
import "./portfolio-design.css";

function CaseArt({ variant }) {
  return (
    <div className={"pf-case-art pf-case-art--" + variant} aria-hidden="true">
      <div className="pf-art-window">
        <div className="pf-art-top"><span /><span /><span /></div>
        {variant === "klar" ? (
          <div className="pf-art-training">
            <span>Сравнение вариантов</span>
            <div className="pf-art-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
        ) : variant === "stream" ? (
          <div className="pf-art-stream">
            <span>Расписание и клипы</span>
            <div className="pf-art-video"><i>▶</i><i>▶</i><i>▶</i></div>
          </div>
        ) : variant === "menu" ? (
          <div className="pf-art-stream">
            <span>Меню</span>
            <div className="pf-art-video"><i>01</i><i>02</i><i>03</i></div>
          </div>
        ) : (
          <div className="pf-art-desk">
            <span>Диагностика сети</span>
            <div><i /><b /><em /></div><div><i /><b /><em /></div><div><i /><b /><em /></div>
          </div>
        )}
      </div>
    </div>
  );
}

function FeaturedCase({ entry, index }) {
  return (
    <article className="pf-case" aria-labelledby={"case-" + entry.key}>
      <CaseArt variant={entry.key} />
      <div className="pf-case-content">
        <p className="pf-case-meta"><b>{String(index + 1).padStart(2, "0")}</b>{entry.kind}</p>
        <h3 id={"case-" + entry.key}>{entry.name}</h3>
        <p>{entry.description}</p>
        <ul className="pf-stack" aria-label="Стек проекта">
          {entry.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="pf-case-strength">{entry.strength}</p>
        <div className="pf-card-links">
          {entry.site && <a href={entry.site} target="_blank" rel="noopener noreferrer" aria-label={"Открыть сайт: " + entry.name}>Открыть сайт <ExternalArrow /></a>}
          {entry.github && <a href={entry.github} target="_blank" rel="noopener noreferrer" aria-label={"GitHub: " + entry.name}>GitHub <ExternalArrow /></a>}
        </div>
      </div>
    </article>
  );
}

function ExternalArrow() {
  return <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const featured = cases.filter((entry) => entry.key !== "menu");
const otherProjects = cases.filter((entry) => entry.key === "menu");

function OtherProjects() {
  return (
    <div className="pf-other-projects">
      <h3>Другие проекты</h3>
      <ul>
        {otherProjects.map((entry) => (
          <li key={entry.key}>
            <div>
              <h4>{entry.name}</h4>
              <p>{entry.description}</p>
            </div>
            <a href={entry.site} target="_blank" rel="noopener noreferrer"
              aria-label={"Открыть демо: " + entry.name}>Открыть демо <ExternalArrow /></a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="pf-projects" aria-labelledby="pf-projects-title" tabIndex={-1}>
      <div className="pf-shell">
        <div className="pf-section-heading">
          <p className="pf-kicker"><span aria-hidden="true" /> 01 · Портфолио</p>
          <h2 className="pf-display" id="pf-projects-title">Избранные проекты<span>.</span></h2>
          <p>Веб-сайты и приложения. Где есть открытое демо, его можно посмотреть без GitHub.</p>
        </div>
        <div className="pf-cases">{featured.map((entry, index) => <FeaturedCase key={entry.key} entry={entry} index={index} />)}</div>
        <OtherProjects />
      </div>
    </section>
  );
}

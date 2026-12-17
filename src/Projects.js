import React from "react";
import cases from "./data/featuredProjects.json";
import "./portfolio-cases.css";

const exhibits = {
  stream: <div className="pc-schedule" data-pf-depth>
    <strong>Эфиры<br />в одном месте.</strong>
    <div><span>Расписание</span><i /><span>Клипы</span><i /><span>Записи</span></div>
  </div>,
  klar: <div className="pc-decision" data-pf-depth>
    <div><strong>А</strong><i /><i /><i /></div>
    <div><strong>Б</strong><i /><i /><i /></div>
    <div><strong>В</strong><i /><i /><i /></div>
    <p>Критерии <b>×</b> веса</p>
  </div>,
  desk: <div className="pc-network" data-pf-depth>
    <div><i /> <span>Подключение</span></div>
    <div><i /> <span>Настройки DNS</span></div>
    <div><i /> <span>Отчёт</span></div>
  </div>,
  menu: <div className="pc-menu" data-pf-depth>
    <span>КАРТА БЛЮД</span>
    <strong>Меню<br />мангальной</strong>
    <div><i /><b>✳</b><i /></div>
  </div>,
};

function ExternalArrow() {
  return <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function FeaturedCase({ entry, index }) {
  return (
    <article className="pc-case" aria-labelledby={"case-" + entry.key}>
      <div className="pc-case-content">
        <p className="pc-case-meta"><b>{String(index + 1).padStart(2, "0")}</b>{entry.kind}</p>
        <h3 id={"case-" + entry.key}>{entry.name}</h3>
        <p className="pc-case-description">{entry.description}</p>
        <p className="pc-case-detail">{entry.strength}</p>
        <ul className="pc-case-stack" aria-label="Стек проекта">
          {entry.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="pc-case-links">
          {entry.site && <a href={entry.site} target="_blank" rel="noopener noreferrer" aria-label={"Открыть сайт: " + entry.name}>Открыть сайт <ExternalArrow /></a>}
          {entry.github && <a href={entry.github} target="_blank" rel="noopener noreferrer" aria-label={"GitHub: " + entry.name}>GitHub <ExternalArrow /></a>}
        </div>
      </div>
      <div className={"pc-exhibit pc-exhibit--" + entry.key} aria-hidden="true">{exhibits[entry.key]}</div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="pf-projects pc-projects" aria-labelledby="pf-projects-title" tabIndex={-1}>
      <div className="pf-shell">
        <div className="pc-title">
          <h2 id="pf-projects-title">Избранные проекты<span>.</span></h2>
        </div>
        <div>{cases.map((entry, index) => <FeaturedCase key={entry.key} entry={entry} index={index} />)}</div>
      </div>
    </section>
  );
}

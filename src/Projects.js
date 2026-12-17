import React, { useState } from "react";
import cases from "./data/featuredProjects.json";
import otherProjects from "./data/otherProjects.json";
import "./portfolio-design.css";
import "./portfolio-archive.css";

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
const categories = ["Все", "Веб", "Мобильные", "Учебные"];
const normalize = (value) => value.toLowerCase().replace(/ё/g, "е").trim();

const archiveGroups = [
  { category: "Веб", title: "Веб-проекты", label: "WEB", type: "web" },
  { category: "Мобильные", title: "Мобильные", label: "APP", type: "app" },
  { category: "Учебные", title: "Учебные работы", label: "LAB", type: "lab" },
];

function ArchiveIcon({ type }) {
  const shape = {
    web: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 9h18M7 7h1m2 0h1" /></>,
    app: <><rect x="7" y="3" width="10" height="18" rx="1.5" /><path d="M10 6h4m-3 12h2" /></>,
    lab: <><path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8" /></>,
  };
  return <svg aria-hidden="true" focusable="false" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{shape[type]}</svg>;
}

function OtherProjects() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = otherProjects.filter((entry) => {
    if (category !== "Все" && entry.category !== category) return false;
    const index = normalize([entry.name, entry.category, entry.summary, entry.repo].filter(Boolean).join(" "));
    return words.every((word) => index.includes(word));
  });
  const reset = () => { setQuery(""); setCategory("Все"); };
  return (
    <section className="pf-other-projects pa-archive" aria-labelledby="pf-other-title">
      <div className="pa-title">
        <h3 id="pf-other-title">Другие проекты</h3>
        <span className="pa-count" role="status" aria-live="polite" aria-atomic="true">
          Показано: {matches.length} из {otherProjects.length}
        </span>
      </div>
      <div className="pa-index">
        <div className="pa-controls">
          <label className="pa-search">
            <span className="sr-only">Поиск по остальным проектам</span>
            <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10.8" cy="10.8" r="5.8" /><path d="m15 15 4.5 4.5" /></svg>
            <input type="search" value={query} placeholder="Найти проект" onChange={(event) => setQuery(event.target.value)} />
          </label>
          <div className="pa-filters" role="group" aria-label="Категории остальных проектов">
            {categories.map((option) => (
              <button key={option} type="button" aria-pressed={category === option}
                onClick={() => setCategory(option)}>{option}</button>
            ))}
          </div>
        </div>
        {matches.length ? (
          <div className="pa-groups">
            {archiveGroups.map((group) => {
              const entries = matches.filter((entry) => entry.category === group.category);
              if (!entries.length) return null;
              return (
                <div className={"pa-drawer pa-drawer--" + group.type} key={group.type}>
                  <div className="pa-folder">
                    <span className="pa-folder-symbol"><ArchiveIcon type={group.type} /></span>
                    <h4 id={"pa-" + group.type}>{group.title}</h4>
                    <span className="pa-folder-code" aria-hidden="true">{group.label}</span>
                  </div>
                  <ul aria-labelledby={"pa-" + group.type}>
                    {entries.map((entry) => {
                      const fileIndex = otherProjects.indexOf(entry) + 1;
                      return (
                        <li key={entry.repo || entry.site}>
                          <span className="pa-file-id" aria-hidden="true">{String(fileIndex).padStart(2, "0")}</span>
                          <div className="pa-file-copy">
                            <h5>{entry.name}</h5>
                            <p>{entry.summary}</p>
                          </div>
                          {entry.site ? (
                            <a href={entry.site} target="_blank" rel="noopener noreferrer" aria-label={"Открыть демо: " + entry.name}>
                              Демо <ExternalArrow />
                            </a>
                          ) : (
                            <a href={"https://github.com/hamletsspeak/" + entry.repo} target="_blank" rel="noopener noreferrer"
                              aria-label={"Код на GitHub: " + entry.name}>Код <ExternalArrow /></a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="pa-empty">
            <p>Под эти условия ничего не нашлось.</p>
            <button type="button" onClick={reset}>Сбросить фильтры</button>
          </div>
        )}
      </div>
    </section>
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

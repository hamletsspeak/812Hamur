import React, { useEffect, useState } from "react";
import { getRepositories } from "./services/githubService";
import { PROJECT_DIRECTIONS, DEEP_DIVE_PROJECTS } from "./data/projectsData";
import "./portfolio-design.css";

const cases = [
  {
    key: "training", name: "HamoTraining", kind: "Приложение · Тренировки",
    description: "Журнал тренировок, воды и добавок с визуализацией прогресса по периодам.",
    stack: ["PostgreSQL", "Chart.js"],
    contribution: "Сделал журналы, сводные показатели и графики прогресса, чтобы вести историю занятий без отдельных таблиц.",
    repo: "HamoTraining",
  },
  {
    key: "stream", name: "Sasagram", kind: "Веб-сайт · Стриминг",
    description: "Расписание, клипы и статусы площадок стримера в одном интерфейсе.",
    stack: ["Next.js", "TypeScript"],
    contribution: "Собрал интерфейс и интеграции для расписания, медиаконтента и статусов площадок.",
    repo: "sasagram", demo: "https://sasavot141.ru",
  },
  {
    key: "desk", name: "ZapretDesk", kind: "Десктоп · Windows",
    description: "Приложение для управления настройками подключения и диагностики сети.",
    stack: ["C#", "WPF"],
    contribution: "Собрал интерфейс для выбора профилей, проверки подключения и работы с настройками DNS.",
    repo: "ZapretDesk",
  },
];

const gitUrl = (name) => "https://github.com/hamletsspeak/" + name;

function CaseArt({ variant }) {
  return (
    <div className={"pf-case-art pf-case-art--" + variant} aria-hidden="true">
      <div className="pf-art-window">
        <div className="pf-art-top"><span /><span /><span /></div>
        {variant === "training" ? (
          <div className="pf-art-training">
            <span>Журнал тренировок</span>
            <div className="pf-art-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
        ) : variant === "stream" ? (
          <div className="pf-art-stream">
            <span>Расписание и клипы</span>
            <div className="pf-art-video"><i>▶</i><i>▶</i><i>▶</i></div>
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
        <details className="pf-case-details">
          <summary>Мой вклад</summary>
          <p>{entry.contribution}</p>
        </details>
        <div className="pf-card-links">
          {entry.demo && <a href={entry.demo} target="_blank" rel="noopener noreferrer">Смотреть сайт <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>}
          <a href={gitUrl(entry.repo)} target="_blank" rel="noopener noreferrer" aria-label={"GitHub: " + entry.name}>GitHub <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
        </div>
      </div>
    </article>
  );
}

const initialArchive = DEEP_DIVE_PROJECTS.map((project) => ({
  ...project, name: project.title, description: project.solution, link: gitUrl(project.repoName),
}));

export default function Projects() {
  const [projects, setProjects] = useState(initialArchive);
  const [direction, setDirection] = useState(PROJECT_DIRECTIONS[0]);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [githubLoaded, setGithubLoaded] = useState(false);

  useEffect(() => {
    if (!archiveOpen || githubLoaded) return undefined;
    let active = true;
    setLoading(true);
    getRepositories()
      .then((result) => {
        if (active && Array.isArray(result) && result.length) setProjects(result);
      })
      .catch(() => { /* Keep locally curated fallback. */ })
      .finally(() => { if (active) { setLoading(false); setGithubLoaded(true); } });
    return () => { active = false; };
  }, [archiveOpen, githubLoaded]);

  const archive = projects.filter((item) =>
    !cases.some((entry) => entry.repo.toLowerCase() === (item.repoName || item.name || "").toLowerCase()) &&
    (direction === "Все" || (item.directions || []).includes(direction)),
  );

  return (
    <section id="projects" className="pf-projects" aria-labelledby="pf-projects-title" tabIndex={-1}>
      <div className="pf-shell">
        <div className="pf-section-heading">
          <p className="pf-kicker"><span aria-hidden="true" /> 01 · Портфолио</p>
          <h2 className="pf-display" id="pf-projects-title">Избранные проекты<span>.</span></h2>
          <p>Три работы, которые показывают мой подход к интерфейсам и интеграциям.</p>
        </div>
        <div className="pf-cases">{cases.map((entry, index) => <FeaturedCase key={entry.key} entry={entry} index={index} />)}</div>
        <details className="pf-archive" onToggle={(event) => setArchiveOpen(event.currentTarget.open)}>
          <summary><span>Все проекты</span><span className="pf-archive-indicator" aria-hidden="true" /></summary>
          <div className="pf-archive-body">
            <div className="pf-filters" role="group" aria-label="Направление проектов">
              {PROJECT_DIRECTIONS.map((item) => <button key={item} type="button" aria-pressed={direction === item} onClick={() => setDirection(item)}>{item}</button>)}
            </div>
            <p className="pf-archive-count" role="status">{loading ? "Обновляю список GitHub…" : "Проектов в архиве: " + archive.length}</p>
            {archive.length ? (
              <div className="pf-archive-grid">
                {archive.map((project) => (
                  <article key={project.id} className="pf-archive-card">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    {DEEP_DIVE_PROJECTS.some((item) => item.repoName === project.repoName) && (
                      <details className="pf-case-details">
                        <summary>Подробнее о проекте</summary>
                        {project.problem && <p><strong>Задача:</strong> {project.problem}</p>}
                        {project.result && <p><strong>Результат:</strong> {project.result}</p>}
                      </details>
                    )}
                    <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={"GitHub: " + project.name}>GitHub <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
                  </article>
                ))}
              </div>
            ) : <p>В этом направлении пока нет проектов в архиве.</p>}
          </div>
        </details>
      </div>
    </section>
  );
}

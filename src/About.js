import React from "react";
import resume from "./data/hhResume.json";

const skillset = ["React", "React Native", "TypeScript", "Expo", "API", "SQL"];
const hiddenCompanies = new Set(["ООО «Альберт Кутуков Бизнес»", "Т-Банк"]);

export default function About() {
  const jobs = Array.isArray(resume.experience) ? resume.experience : [];
  return (
    <section id="about" className="pf-about" aria-labelledby="pf-about-title" tabIndex={-1}>
      <div className="pf-shell pf-about-layout">
        <div className="pf-about-intro">
          <h2 id="pf-about-title" className="pf-display">Обо мне<span>.</span></h2>
          <p>Работал с мобильными интерфейсами, интеграцией API и синхронизацией пользовательских данных.</p>
          <ul className="pf-stack" aria-label="Ключевые навыки">
            {skillset.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
        {!!jobs.length && (
          <div className="pf-about-history">
            <h3>Опыт</h3>
            <ol>
              {jobs.map((job, i) => (
                <li key={`${job.company}-${i}`}>
                  <p className="pf-about-period">{job.period}</p>
                  <h4>{job.role || "Работа"}</h4>
                  {job.company && !hiddenCompanies.has(job.company) && <p className="pf-about-company">{job.company}</p>}
                  {job.description && <p>{job.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}

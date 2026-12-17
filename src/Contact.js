import React from "react";
import resume from "./data/hhResume.json";

const Contact = () => {
  const email = resume?.contacts?.email;
  return (
    <section id="contact" className="portfolio-contact px-5 py-16 sm:py-20" aria-labelledby="contact-title">
      <div className="max-w-6xl mx-auto">
        <div className="portfolio-contact-panel">
          <div>
            <span className="portfolio-contact-label">Связь</span>
            <h2 id="contact-title" className="section-title">Давайте знакомиться</h2>
            <p>Если хотите обсудить проект или работу, напишите в Telegram или на почту.</p>
          </div>
          <div className="portfolio-contact-actions">
            <a className="btn-primary" href="https://t.me/hamletsspeak">Написать в Telegram <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
            {email && <a className="btn-outline" href={`mailto:${email}`}>Написать на почту <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

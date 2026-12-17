import React, { useState, useEffect } from "react";

const COOKIE_KEY = "cookie_consent_accepted";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(!localStorage.getItem(COOKIE_KEY));
    } catch {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try { localStorage.setItem(COOKIE_KEY, "true"); } catch { /* session-only dismissal */ }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="portfolio-cookie">
      <div className="glass-card rounded-xl p-3 w-full flex flex-wrap items-center gap-2">
        <span className="flex-1 min-w-[135px] text-xs text-slate-700 leading-relaxed">
          Сайт использует cookie для работы интерфейса.
        </span>
        <button type="button" onClick={handleAccept} className="btn-primary portfolio-cookie-action font-semibold shrink-0">
          Принять
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;

import React, { Suspense, lazy } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import PortfolioMotion from "./PortfolioMotion";
import Header from "./Header";
import Contact from "./Contact";
import Footer from "./Footer";
import { AuthProvider } from "./contexts/AuthContext";
import { AnimationProvider } from "./config/animations";
import CookieConsent from "./components/CookieConsent";
import { LanguageProvider } from "./contexts/LanguageContext";
import "./index.css";

const About = lazy(() => import("./About"));
const Projects = lazy(() => import("./Projects"));
const SecretVideoSection = lazy(() => import("./SecretVideoSection"));
const WebGLGame = lazy(() => import("./components/WebGLGame"));
const AIAssistant = lazy(() => import("./components/AIAssistant"));
const ratingConfigured = Boolean(process.env.REACT_APP_SUPABASE_URL && process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY);

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AnimationProvider>
          <Router>
            <div className="portfolio-shell">
              <Navbar />
              <Routes>
                <Route path="/webgl-game" element={
                  <Suspense fallback={<p role="status" className="portfolio-loading">Открываю игру…</p>}>
                    <WebGLGame />
                  </Suspense>
                } />
                <Route path="*" element={
                  <main id="main">
                    <PortfolioMotion />
                    <Header />
                    <Suspense fallback={<section id="projects" className="portfolio-loading" role="status">Загружаю проекты…</section>}>
                      <Projects />
                    </Suspense>
                    <Suspense fallback={<section id="about" className="portfolio-loading" role="status">Загружаю резюме…</section>}>
                      <About />
                    </Suspense>
                    <Contact />
                    {ratingConfigured && <Suspense fallback={null}><SecretVideoSection /></Suspense>}
                    <Footer />
                  </main>
                } />
              </Routes>
              <CookieConsent />
              <Suspense fallback={null}><AIAssistant /></Suspense>
            </div>
          </Router>
        </AnimationProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;

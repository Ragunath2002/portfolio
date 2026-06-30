import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
import BackgroundCanvas from './components/BackgroundCanvas';

export default function App() {
  const [theme, setTheme] = useState(() => {
    // Default to dark mode
    const saved = localStorage.getItem('portfolio-theme');
    return saved || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Dynamic Google Analytics (GA4) script loader
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (!measurementId) return;

    // Check if script already exists to avoid duplicate script tags on hot reload
    if (document.getElementById('google-analytics-gtag')) return;

    // Create and append the gtag script tag
    const script = document.createElement('script');
    script.id = 'google-analytics-gtag';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    // Initialize the global dataLayer and gtag function
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
  }, []);


  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      {/* Dynamic Interactive Background */}
      <BackgroundCanvas />

      {/* Mobile-Only Fixed Profile Background */}
      <div className="mobile-profile-bg"></div>

      {/* Floating Glassmorphic Header */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Page Content */}
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <ContactForm />
      </main>

      {/* Glassmorphic Footer */}
      <footer className="footer-container">
        <div className="container footer-content">
          <span className="logo-text">RAGUNATH<span className="gradient-text">.dev</span></span>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} RAGUNATH K G. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

import React, { useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/portfolio/Navbar';
import Hero from './components/portfolio/Hero';
import Skills from './components/portfolio/Skills';
import About from './components/portfolio/About';
import Projects from './components/portfolio/Project';
import Contact from './components/portfolio/Contact';
import Footer from './components/portfolio/Footer';
import ScrollToTop from './components/portfolio/ScrollToTop';

function App() {
  useEffect(() => {
    // Smooth scrolling logic for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetIdString = targetId as string;
        const targetElement = document.querySelector(targetIdString);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="bg-background text-foreground selection:bg-primary/30 selection:text-white transition-colors duration-300">
          <Navbar />
          <main>
            <Hero />
            <Skills />
            <About />
            <Projects />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

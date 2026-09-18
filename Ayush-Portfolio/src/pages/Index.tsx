
import React from 'react';
import { useTheme } from '../context/useTheme';
import AnimatedBackground from '../components/AnimatedBackground';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Contact from './contact';

const Index: React.FC = () => {
  const { darkMode } = useTheme();

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactClick = () => scrollToId('contact');
  
  const handleResumeClick = () => {
    window.open(
        '/Ayush_Singh_Rawat_Resume.pdf','_blank'
    );
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[-10]">
        <AnimatedBackground darkMode={darkMode} />
      </div>

      <div className="content-layer relative z-10">
        <Hero onContactClick={handleContactClick} onResumeClick={handleResumeClick} />
        <Projects />
        <section id="contact" className="min-h-screen">
          <Contact />
        </section>
      </div>
    </>
  );
};

export default Index;

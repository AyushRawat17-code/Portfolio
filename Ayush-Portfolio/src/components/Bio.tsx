
import React from 'react';
import { useTheme } from '../context/useTheme';
import { Link } from 'react-router-dom';

const Bio: React.FC = () => {
  const { darkMode } = useTheme();
  
  return (
    <div className="max-w-4xl text-center animate-fade-in px-4 relative z-20">
      <div className="flex flex-col items-center justify-center space-y-6 text-center">
        <h1 className="bg-custom-gradient text-4xl md:text-6xl lg:text-7xl font-bold">
      Hi, I'm Ayush!
        </h1>
        
        <h2 className={`md:text-xl text-base transition-colors duration-300 ${
          darkMode ? 'text-gray-300' : 'text-gray-800'
        }`}>
          Full-Stack Developer | Java &amp; React | BCA Graduate
        </h2>
        
        <p className={`text-base md:text-lg lg:text-xl leading-relaxed mb-8 md:mb-10 transition-colors duration-300 max-w-3xl mx-auto ${
          darkMode ? 'text-gray-200' : 'text-gray-700'
        }`}>
          I'm a developer who builds reliable, user-focused applications across the stack, from React interfaces to Java Spring Boot backends. I've built an AI-powered mock interview platform, REST APIs and caching systems, and I enjoy solving performance and design problems. I recently completed my BCA at JEMTEC Greater Noida (2023 - 2026) and I'm always exploring new technologies.
          <Link 
            to="/about" 
            className={`inline-block ml-2 underline hover:no-underline transition-all duration-200 ${
              darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-500'
            }`}
          >
            Learn more →
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Bio;

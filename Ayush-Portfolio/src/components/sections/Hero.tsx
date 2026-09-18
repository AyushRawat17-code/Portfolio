
import React from 'react';
import Bio from '../Bio';
import { MagneticButton } from '../buttons';

interface HeroProps {
  onContactClick: () => void;
  onResumeClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick, onResumeClick }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-6 md:py-8 ">
      <div className="flex flex-col items-center justify-center px-4 md:px-6 w-full pt-20 md:pt-16">
        <Bio />

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8 w-full max-w-md">
          <MagneticButton 
            text="Contact Me" 
            onClick={onContactClick} 
            className="w-full sm:w-auto min-w-[140px] text-center" 
          />

          <MagneticButton 
            text="View Resume" 
            onClick={onResumeClick} 
            className="w-full sm:w-auto min-w-[140px] text-center" 
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

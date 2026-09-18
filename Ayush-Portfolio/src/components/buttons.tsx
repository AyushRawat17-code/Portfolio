
import React from 'react';
import { useTheme } from '../context/useTheme';
import useMagneticCursor from '../hooks/useMagneticCursor';

const magneticConfig = {
    strength: 0.3,
    maxRotation: 5,
    activationDistance: 120,
    transitionSpeed: 0.3,
};

export const MagneticButton: React.FC<{ 
  text: string; 
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void; 
  className?: string 
}> = ({ text, onClick, className }) => {
    const { darkMode } = useTheme();
    const [buttonRef, isHovered] = useMagneticCursor<HTMLButtonElement>(magneticConfig);

    return (
        <button
            ref={buttonRef}
            onClick={onClick}
            className={`perspective-1000 transition-all duration-300 ease-out
            py-2.5 px-6 font-medium rounded-lg border shadow-md hover:shadow-lg transform hover:scale-105
            ${darkMode 
                ? 'bg-[#333333] text-white hover:bg-[#444444] border-gray-700' 
                : 'bg-black text-white hover:bg-gray-800 border-gray-300'
            } 
            ${isHovered ? 'z-10' : ''} ${className}`}
            style={{
                transform: 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                transformOrigin: 'center center'
            }}
        >
            {text}
        </button>
    );
};

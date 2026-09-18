import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/useTheme';
import useMagneticCursor from '../../hooks/useMagneticCursor';
import { cn } from '@/lib/utils';

const magneticConfig = {
  strength: 0.5,
  maxRotation: 8,
  activationDistance: 150,
  transitionSpeed: 0.2,
};

const Header: React.FC = () => {
  const { darkMode } = useTheme();
  const [logoRef] = useMagneticCursor<HTMLDivElement>(magneticConfig);

  return (
    // Hide logo on mobile (under md breakpoint), show from md and up
    <div className="hidden md:block fixed top-0 left-0 px-4 md:px-6 py-3 md:py-4 z-50">
      <Link to="/">
        <div
          ref={logoRef}
          className={cn(
            "font-bold text-lg transition-colors cursor-pointer",
            darkMode ? "text-white hover:text-gray-300" : "text-black hover:text-gray-700"
          )}
        >
          AR.
        </div>
      </Link>
    </div>
  );
};

export default Header;

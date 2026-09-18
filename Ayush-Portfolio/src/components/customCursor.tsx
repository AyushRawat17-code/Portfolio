import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useTheme } from '../context/useTheme';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { darkMode } = useTheme();

  const isTouchDevice = () => {
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches
    );
  };
  
const lastMousePosition = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (isTouchDevice()) {
      document.body.style.cursor = 'auto';
      return;
    }

    document.body.style.cursor = 'none';

    let frameId: number;

    const onMouseMove = (e: MouseEvent) => {
      
       const { clientX: x, clientY: y } = e;
  lastMousePosition.current = { x, y };

  updateCursorPosition(x, y);

   cursorRef.current.style.left = `${x}px`;
     cursorRef.current.style.top = `${y}px`;
      
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.left = `${x}px`;
          cursorRef.current.style.top = `${y}px`;
          cursorRef.current.style.opacity = '1';
        }
      });
    };
const updateCursorPosition = (x: number, y: number) => {
  // const scaleCompensation = 1 / 0.9;
  // const scrollX = window.pageXOffset || document.documentElement.scrollLeft;
  // const scrollY = window.pageYOffset || document.documentElement.scrollTop;

  // const adjustedX = (x + scrollX) * scaleCompensation;
  // const adjustedY = (y + scrollY) * scaleCompensation;

  cancelAnimationFrame(frameId);
  frameId = requestAnimationFrame(() => {
    if (cursorRef.current) {
      cursorRef.current.style.left = `${x}px`;
      cursorRef.current.style.top = `${y}px`;
      cursorRef.current.style.opacity = '1';
    }
  });
};
  const onScroll = () => {
  const { x, y } = lastMousePosition.current;
  updateCursorPosition(x, y);
};

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const computedStyle = window.getComputedStyle(target);
      const isClickable =
        computedStyle.cursor === 'pointer' ||
        ['A', 'BUTTON'].includes(target.tagName) ||
        target.closest('a, button') !== null;

      if (cursorRef.current) {
        cursorRef.current.style.setProperty('--cursor-scale', isClickable ? '1.3' : '1');
      }
    };

    const onMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    const onMouseEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('scroll', onScroll);
// ...


    return () => {
      document.body.style.cursor = 'auto';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (isTouchDevice()) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none hidden md:block"
      style={{
        width: '24px',
        height: '24px',
        opacity: 0,
        transform: 'translate(-50%, -50%)',
        transition: 'opacity 0.15s ease-out',
        zIndex: 99999,
        willChange: 'left, top, opacity',
      }}
    >
      <div className="relative flex items-center justify-center w-full h-full scale-[var(--cursor-scale,1)] transition-transform duration-150 ease-out">
        <div
          className={cn(
            'absolute h-3 w-3 border-2 rounded-full animate-ping opacity-30',
            darkMode ? 'border-white' : 'border-black'
          )}
        />
        <div
          className={cn(
            'absolute h-3 w-3 rounded-full transform scale-50',
            darkMode ? 'bg-white/70' : 'bg-black/70'
          )}
        />
      </div>
    </div>
  );
};

export default CustomCursor;

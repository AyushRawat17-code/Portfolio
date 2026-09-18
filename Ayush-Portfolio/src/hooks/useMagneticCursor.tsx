
import { useState, useEffect, useRef, RefObject } from 'react';

interface MagneticConfig {
  strength?: number;
  maxRotation?: number;
  activationDistance?: number;
  transitionSpeed?: number;
}

const useMagneticCursor = <T extends HTMLElement>(
  config: MagneticConfig = {}
): [RefObject<T>, boolean] => {
  const {
    strength = 0.5,
    maxRotation = 10,
    activationDistance = 200,
    transitionSpeed = 0.15,
  } = config;
  
  const ref = useRef<T>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Enhanced touch device detection
  const isTouchDevice = () => {
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    );
  };
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    // Completely disable magnetic effects on touch devices
    if (isTouchDevice()) {
      return;
    }
    
    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
      if (distance < activationDistance) {
        setIsHovered(true);
        const normalizedDistance = Math.min(distance, activationDistance) / activationDistance;
        const power = (1 - normalizedDistance) * strength;
        
        targetX = distanceX * power;
        targetY = distanceY * power;
      } else if (isHovered) {
        setIsHovered(false);
        targetX = 0;
        targetY = 0;
      }
    };
    
    const update = () => {
      if (!element) return;
      
      // Smooth interpolation for movement
      currentX += (targetX - currentX) * transitionSpeed;
      currentY += (targetY - currentY) * transitionSpeed;
      
      // Calculate rotation based on movement
      const rotateY = -Math.min(Math.max(currentX / 10, -maxRotation), maxRotation);
      const rotateX = Math.min(Math.max(currentY / 10, -maxRotation), maxRotation);
      
      // Apply transform
      element.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      
      animationFrameId = requestAnimationFrame(update);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    update();
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      
      if (element) {
        element.style.transform = '';
      }
    };
  }, [strength, maxRotation, activationDistance, transitionSpeed, isHovered]);
  
  return [ref, isHovered];
};

export default useMagneticCursor;

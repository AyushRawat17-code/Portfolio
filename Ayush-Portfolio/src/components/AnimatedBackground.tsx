
import React, { useEffect, useRef, useState } from 'react';

interface Node {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  moveX: number;
  moveY: number;
  moveRadius: number;
  moveSpeed: number;
  moveOffset: number;
  radius: number;
  rotation: number;
  rotationSpeed: number;
  lines: {
    angle: number;
    length: number;
    opacity: number;
  }[];
  opacity: number;
  currentOpacity: number;
  update: (time: number, width: number, height: number, mouseX: number, mouseY: number) => void;
  draw: (ctx: CanvasRenderingContext2D, darkMode: boolean, isMobile: boolean) => void;
}

interface AnimatedBackgroundProps {
  darkMode: boolean;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ darkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const mousePositionRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 500;
    let height = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mousePositionRef.current = { x: event.clientX, y: event.clientY };
    };

    const resizeCanvas = () => {
       width = window.innerWidth;         
canvas.width = width;
  height = document.documentElement.scrollHeight; 
  canvas.height = height;
  initNodes();
    };

    class NodeClass implements Node {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      moveX: number;
      moveY: number;
      moveRadius: number;
      moveSpeed: number;
      moveOffset: number;
      radius: number;
      rotation: number;
      rotationSpeed: number;
      lines: { angle: number; length: number; opacity: number }[];
      opacity: number;
      currentOpacity: number;

      constructor(x: number, y: number, lines: [number, number][], isMobile: boolean) {
        this.baseX = x;
        this.baseY = y;

        this.x = (x * window.innerWidth) / 100;
        this.y = (y * window.innerHeight) / 100;

        this.moveX = 0;
        this.moveY = 0;
        this.moveRadius = 1 + Math.random() * 2;
        this.moveSpeed = 0.2 + Math.random() * 0.4;
        this.moveOffset = Math.random() * Math.PI * 2;

        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() * 0.02) - 0.01;

        // Smaller radius on mobile
        this.radius = isMobile ? 0.8 + Math.random() * 0.8 : 1.5 + Math.random() * 1.5;

        this.lines = lines.map(([angle, length]) => {
          const radians = (angle * Math.PI) / 180;
          return {
            angle: radians,
            // Shorter lines on mobile
            length: isMobile ? length * 0.4 : length * 0.7,
            // Lower opacity on mobile
            opacity: isMobile ? 0.08 + Math.random() * 0.12 : 0.15 + Math.random() * 0.3
          };
        });

        // Lower base opacity on mobile
        this.opacity = isMobile ? 0.2 + Math.random() * 0.2 : 0.4 + Math.random() * 0.4;
        this.currentOpacity = this.opacity;
      }

      update(time: number, width: number, height: number, mouseX: number, mouseY: number) {
        this.moveX = Math.sin(time * this.moveSpeed + this.moveOffset) * this.moveRadius;
        this.moveY = Math.cos(time * (this.moveSpeed * 0.8) + this.moveOffset) * this.moveRadius;

        const baseXPixels = (this.baseX * width) / 100;
        const baseYPixels = (this.baseY * height) / 100;

        const dx = mouseX - baseXPixels;
        const dy = mouseY - baseYPixels;
        const distance = Math.sqrt(dx * dx + dy * dy);

        let magnetX = 0;
        let magnetY = 0;

        const magneticRadius = 250;
        if (distance < magneticRadius) {
          const force = (1 - distance / magneticRadius) * 15;
          magnetX = (dx / distance) * force;
          magnetY = (dy / distance) * force;
        }

        this.x = baseXPixels + this.moveX + magnetX;
        this.y = baseYPixels + this.moveY + magnetY;

        this.rotation += this.rotationSpeed;

        this.currentOpacity = 0.3 + this.opacity * 0.7 * (0.5 + 0.5 * Math.sin(time * 0.7 + this.moveOffset));
      }

      draw(ctx: CanvasRenderingContext2D, darkMode: boolean, isMobile: boolean) {
        const color = darkMode ? 'rgba(255, 255, 255,' : 'rgba(0, 0, 0,';
        
        // Further reduce opacity on mobile
        const finalOpacity = isMobile ? this.currentOpacity * 0.5 : this.currentOpacity;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = color + finalOpacity + ')';
        ctx.fill();

        this.lines.forEach(line => {
          const rotatedAngle = line.angle + this.rotation;
          const endX = this.x + (line.length * width / 100) * Math.cos(rotatedAngle);
          const endY = this.y + (line.length * height / 100) * Math.sin(rotatedAngle);

          ctx.beginPath();
          ctx.moveTo(this.x, this.y);
          ctx.lineTo(endX, endY);
          ctx.strokeStyle = color + (line.opacity * finalOpacity) + ')';
          ctx.lineWidth = isMobile ? 0.5 : 0.8;
          ctx.stroke();
        });
      }
    }

    const generateScatteredNodes = () => {
      const nodes: [number, number, [number, number][]][] = [];
      // Reduce node count on mobile
      const totalNodes = isMobile ? 12 + Math.floor(Math.random() * 8) : 25 + Math.floor(Math.random() * 15);

      for (let i = 0; i < totalNodes; i++) {
        const x = Math.random() * 100;
        const y = Math.random() * 100;

        // Fewer lines per node on mobile
        const lineCount = isMobile ? Math.floor(Math.random() * 1) + 1 : Math.floor(Math.random() * 2) + 1;
        const lines: [number, number][] = [];

        for (let j = 0; j < lineCount; j++) {
          const angle = Math.random() * 360;
          const length = isMobile ? 3 + Math.random() * 6 : 5 + Math.random() * 10;
          lines.push([angle, length]);
        }

        nodes.push([x, y, lines]);
      }

      return nodes;
    };

    function initNodes() {
      const nodeDefinitions = generateScatteredNodes();
      nodesRef.current = nodeDefinitions.map(def => new NodeClass(def[0], def[1], def[2], isMobile));
    }

    function animate() {
      const time = performance.now() * 0.001;

      ctx.clearRect(0, 0, width, height);

      nodesRef.current.forEach(node => {
        node.update(time, width, height, mousePositionRef.current.x, mousePositionRef.current.y);
        node.draw(ctx, darkMode, isMobile);
      });

      animationRef.current = requestAnimationFrame(animate);
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    initNodes();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationRef.current);
    };
  }, [darkMode, isMobile]);

return (
  <canvas
    ref={canvasRef}
    className="pointer-events-none"
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -10, // lower than any content
      pointerEvents: 'none', // ensure no interaction is blocked
    }}
    aria-hidden="true"
  />
);
};

export default AnimatedBackground;

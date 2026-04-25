import { useEffect, useRef } from 'react';

const Starfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    class Star {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      fadeDirection: number;
      shape: 'circle' | 'square' | 'cross';

      constructor(initY?: number) {
        this.x = Math.random() * width;
        this.y = initY !== undefined ? initY : Math.random() * height;
        // Varying sizes (smaller than before)
        this.size = Math.random() * 0.8 + 0.1;
        this.speed = this.size * 0.5 + (Math.random() * 0.2);
        this.opacity = Math.random();
        this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
        // Different shapes
        const shapes: ('circle' | 'square' | 'cross')[] = ['circle', 'circle', 'circle', 'square', 'cross'];
        this.shape = shapes[Math.floor(Math.random() * shapes.length)];
      }

      update() {
        this.y -= this.speed;
        
        if (this.y < 0) {
          this.y = height;
          this.x = Math.random() * width;
        }

        // Twinkle effect
        this.opacity += this.fadeDirection * 0.01;
        if (this.opacity >= 1) {
          this.opacity = 1;
          this.fadeDirection = -1;
        } else if (this.opacity <= 0.1) {
          this.opacity = 0.1;
          this.fadeDirection = 1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        
        // Add glow to bigger stars
        if (this.size > 0.6) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = `rgba(255, 255, 255, ${this.opacity})`;
        } else {
          ctx.shadowBlur = 0;
        }

        if (this.shape === 'circle') {
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.shape === 'square') {
          ctx.rect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
          ctx.fill();
        } else if (this.shape === 'cross') {
          ctx.moveTo(this.x - this.size * 2.5, this.y);
          ctx.lineTo(this.x + this.size * 2.5, this.y);
          ctx.moveTo(this.x, this.y - this.size * 2.5);
          ctx.lineTo(this.x, this.y + this.size * 2.5);
          ctx.lineWidth = this.size * 0.4;
          ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
          ctx.stroke();
        }
      }
    }

    // Populate stars
    const stars = Array.from({ length: 1500 }, () => new Star());

    const render = () => {
      // Pure deep black space
      ctx.fillStyle = '#030303'; 
      ctx.fillRect(0, 0, width, height);

      stars.forEach(star => {
        star.update();
        star.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

export default Starfield;

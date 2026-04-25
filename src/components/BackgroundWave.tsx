import { useEffect, useRef } from 'react';

const BackgroundWave = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Define wave layers with different frequencies, amplitudes, and gradient colors
      const waves = [
        { 
          yOffset: height * 0.5, 
          amplitude: 110, 
          frequency: 0.002, 
          speed: 0.025,
          baseThickness: 80,
          thicknessVariance: 50,
          colorStops: ['rgba(255, 20, 147, 0)', 'rgba(255, 20, 147, 0.8)', 'rgba(138, 43, 226, 0.9)', 'rgba(0, 191, 255, 0)'] // Vibrant Pink to Violet to Deep Sky Blue
        },
        { 
          yOffset: height * 0.5, 
          amplitude: 150, 
          frequency: 0.0015, 
          speed: 0.02,
          baseThickness: 60,
          thicknessVariance: 40,
          colorStops: ['rgba(255, 0, 255, 0)', 'rgba(255, 0, 255, 0.8)', 'rgba(75, 0, 130, 0.9)', 'rgba(0, 255, 255, 0)'] // Magenta to Indigo to Cyan
        },
        { 
          yOffset: height * 0.5, 
          amplitude: 80, 
          frequency: 0.003, 
          speed: 0.035,
          baseThickness: 100,
          thicknessVariance: 60,
          colorStops: ['rgba(255, 69, 0, 0)', 'rgba(255, 20, 147, 0.7)', 'rgba(138, 43, 226, 0.8)', 'rgba(30, 144, 255, 0)'] // Red-Orange to Pink to Dodger Blue
        }
      ];

      waves.forEach((wave, index) => {
        const upperPoints = [];
        const lowerPoints = [];

        for (let x = 0; x <= width; x += 10) {
          // Add some complex interlocking movement by incorporating time and x
          const yBase = wave.yOffset + 
                    Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude * 
                    Math.sin(time * 0.003 + index);
          
          const thickness = wave.baseThickness + Math.sin(x * wave.frequency * 2 + time * wave.speed * 1.5) * wave.thicknessVariance;

          upperPoints.push({ x, y: yBase - thickness / 2 });
          lowerPoints.push({ x, y: yBase + thickness / 2 });
        }

        ctx.beginPath();
        ctx.moveTo(upperPoints[0].x, upperPoints[0].y);
        for (let i = 1; i < upperPoints.length; i++) {
          ctx.lineTo(upperPoints[i].x, upperPoints[i].y);
        }
        for (let i = lowerPoints.length - 1; i >= 0; i--) {
          ctx.lineTo(lowerPoints[i].x, lowerPoints[i].y);
        }
        ctx.closePath();

        // Create horizontal gradient for the wave fill matching the reference
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, wave.colorStops[0]);
        gradient.addColorStop(0.3, wave.colorStops[1]);
        gradient.addColorStop(0.7, wave.colorStops[2]);
        gradient.addColorStop(1, wave.colorStops[3]);

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      time += 1;
      requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-80"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default BackgroundWave;

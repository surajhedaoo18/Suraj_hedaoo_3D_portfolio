import React, { useEffect, useRef } from 'react';

export const CinematicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle setup for floating dust & light fog specks
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.5,
      speedX: (Math.random() - 0.5) * 0.15,
      speedY: -Math.random() * 0.25 - 0.05,
      opacity: Math.random() * 0.4 + 0.1,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }));

    // Soft fog blobs
    const fogBlobs = [
      { x: width * 0.2, y: height * 0.3, radius: 350, opacity: 0.04, dx: 0.05, dy: 0.03 },
      { x: width * 0.8, y: height * 0.7, radius: 450, opacity: 0.05, dx: -0.04, dy: -0.02 },
      { x: width * 0.5, y: height * 0.5, radius: 400, opacity: 0.03, dx: 0.02, dy: -0.04 },
    ];

    const resizeObserver = new ResizeObserver(() => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
    resizeObserver.observe(document.body);

    let time = 0;
    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Base atmospheric color gradient
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      bgGradient.addColorStop(0, '#0E1014');
      bgGradient.addColorStop(0.5, '#12151B');
      bgGradient.addColorStop(1, '#0B0D10');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Render subtle fog blobs
      fogBlobs.forEach((fog) => {
        fog.x += fog.dx;
        fog.y += fog.dy;
        if (fog.x < -100 || fog.x > width + 100) fog.dx *= -1;
        if (fog.y < -100 || fog.y > height + 100) fog.dy *= -1;

        const fogGrad = ctx.createRadialGradient(
          fog.x,
          fog.y,
          0,
          fog.x,
          fog.y,
          fog.radius
        );
        fogGrad.addColorStop(0, `rgba(217, 119, 6, ${fog.opacity})`);
        fogGrad.addColorStop(0.6, `rgba(22, 27, 34, ${fog.opacity * 0.5})`);
        fogGrad.addColorStop(1, 'rgba(14, 16, 20, 0)');

        ctx.fillStyle = fogGrad;
        ctx.beginPath();
        ctx.arc(fog.x, fog.y, fog.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render floating dust particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += Math.sin(time * p.pulseSpeed * 10) * 0.002;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.fillStyle = `rgba(246, 183, 60, ${Math.max(0.05, Math.min(0.5, p.opacity))})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Subtle vignette effect
      const vignette = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.4,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      vignette.addColorStop(0, 'rgba(14, 16, 20, 0)');
      vignette.addColorStop(1, 'rgba(6, 7, 9, 0.75)');

      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      style={{ opacity: 0.9 }}
    />
  );
};

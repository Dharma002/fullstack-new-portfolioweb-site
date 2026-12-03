import React, { useEffect, useRef } from 'react';

const Cursor = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -100, y: -100, prevX: -100, prevY: -100, speed: 0 });
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const dx = e.clientX - mouseRef.current.x;
      const dy = e.clientY - mouseRef.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      mouseRef.current.prevX = mouseRef.current.x;
      mouseRef.current.prevY = mouseRef.current.y;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.speed = speed;

      // Mouse speed ke hisaab se particles generate karna
      const count = Math.min(Math.floor(speed / 4) + 1, 4);
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          size: Math.random() * 4 + 2,
          speedX: (Math.random() - 0.5) * 1.5 - dx * 0.05,
          speedY: (Math.random() - 0.5) * 1.5 - dy * 0.05,
          alpha: 1,
          decay: Math.random() * 0.02 + 0.02,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop (60-120 FPS render)
    let animationFrameId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const { x, y } = mouseRef.current;

      // 1. Draw glowing background aura around cursor
      if (x > 0 && y > 0) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 35);
        gradient.addColorStop(0, 'rgba(255, 153, 51, 0.45)');
        gradient.addColorStop(0.5, 'rgba(255, 153, 51, 0.15)');
        gradient.addColorStop(1, 'rgba(255, 153, 51, 0)');

        ctx.beginPath();
        ctx.arc(x, y, 35, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core bright center dot
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FF9933';
        ctx.shadowColor = '#FF9933';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      // 2. Draw & Update glowing particle trail
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha -= p.decay;
        p.size *= 0.96;

        if (p.alpha <= 0 || p.size <= 0.3) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 153, 51, ${p.alpha})`;
        ctx.shadowColor = '#FF9933';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[99999] hidden md:block"
    />
  );
};

export default Cursor;
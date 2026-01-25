import { useEffect, useRef } from 'react';

export function GlobalParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    // Responsive particle count - INCREASED for better visibility
    const getParticleCount = () => {
      if (typeof window === 'undefined') return 120;
      return window.innerWidth < 768 ? 100 : 200;
    };

    // Resize handler
    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      // Reinitialize particles on resize
      initParticles(window.innerWidth, window.innerHeight);
    };

    // Initialize particles - concentrated on sides only, minimal in center
    const initParticles = (width, height) => {
      const count = getParticleCount();

      particles = Array(count).fill(null).map(() => {
        // Only on sides - no center particles
        const isLeftSide = Math.random() < 0.5;
        let x;

        if (isLeftSide) {
          // Left side (0-20% of width)
          x = Math.random() * width * 0.2;
        } else {
          // Right side (80-100% of width)
          x = width * 0.8 + Math.random() * width * 0.2;
        }

        return {
          x,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: 2 + Math.random() * 3,
          isAccent: Math.random() > 0.7,
          isLeftSide, // Track which side particle belongs to
        };
      });
    };

    // Animation loop
    function animate() {
      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      // Draw connections between nearby particles
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const opacity = 0.2 * (1 - dist / 150);
            if (particles[i].isAccent || particles[j].isAccent) {
              ctx.strokeStyle = `rgba(34, 197, 94, ${opacity * 0.8})`;
            } else {
              ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.7})`;
            }
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      const leftBound = width * 0.2;
      const rightBound = width * 0.8;

      particles.forEach((p) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Keep particles on their respective sides
        if (p.isLeftSide) {
          // Left side particles stay in 0-20% zone
          if (p.x < 0 || p.x > leftBound) p.vx *= -1;
          p.x = Math.max(0, Math.min(leftBound, p.x));
        } else {
          // Right side particles stay in 80-100% zone
          if (p.x < rightBound || p.x > width) p.vx *= -1;
          p.x = Math.max(rightBound, Math.min(width, p.x));
        }

        // Vertical bounds
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.y = Math.max(0, Math.min(height, p.y));

        // Draw particle with glow effect
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isAccent) {
          // Green accent particles with glow
          ctx.shadowColor = 'rgba(34, 197, 94, 0.5)';
          ctx.shadowBlur = 8;
          ctx.fillStyle = 'rgba(34, 197, 94, 0.7)';
        } else {
          // Purple base particles with glow
          ctx.shadowColor = 'rgba(139, 92, 246, 0.4)';
          ctx.shadowBlur = 6;
          ctx.fillStyle = 'rgba(139, 92, 246, 0.55)';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationId = requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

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

    // Initialize particles - keep them on edges only
    const initParticles = (width, height) => {
      const count = getParticleCount();
      const safeZoneStart = width * 0.2;  // Left boundary of safe zone
      const safeZoneEnd = width * 0.8;    // Right boundary of safe zone

      particles = Array(count).fill(null).map(() => {
        const isLeftSide = Math.random() > 0.5;
        const x = isLeftSide
          ? Math.random() * safeZoneStart  // Left edge (0-20%)
          : safeZoneEnd + Math.random() * (width - safeZoneEnd);  // Right edge (80-100%)

        return {
          x,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: 2 + Math.random() * 3,
          isAccent: Math.random() > 0.7,
          isLeftSide,  // Track which side this particle belongs to
        };
      });
    };

    // Animation loop
    function animate() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const safeZoneStart = width * 0.2;
      const safeZoneEnd = width * 0.8;

      ctx.clearRect(0, 0, width, height);

      // Draw connections - only between particles on the same side
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          // Only connect particles on the same side
          if (particles[i].isLeftSide !== particles[j].isLeftSide) continue;

          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const opacity = 0.25 * (1 - dist / 180);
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
      particles.forEach((p) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges and safe zone boundaries
        if (p.isLeftSide) {
          // Left side particles: stay between 0 and safeZoneStart
          if (p.x < 0 || p.x > safeZoneStart) p.vx *= -1;
          p.x = Math.max(0, Math.min(safeZoneStart, p.x));
        } else {
          // Right side particles: stay between safeZoneEnd and width
          if (p.x < safeZoneEnd || p.x > width) p.vx *= -1;
          p.x = Math.max(safeZoneEnd, Math.min(width, p.x));
        }

        // Vertical bounds unchanged
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.y = Math.max(0, Math.min(height, p.y));

        // Draw particle with glow effect for better visibility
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
        ctx.shadowBlur = 0;  // Reset shadow for next iteration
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
      className="fixed inset-0 w-screen h-screen pointer-events-none blur-[3px]"
      style={{ zIndex: 0 }}
    />
  );
}

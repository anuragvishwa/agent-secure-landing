import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Terminal } from "./Terminal";

// Canvas-based floating security elements
function FloatingSecurityElements() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    // Floating elements
    const floatingElements = [];
    const glowOrbs = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      // Initialize floating shields
      floatingElements.length = 0;
      const positions = [
        { x: 0.08, y: 0.15, size: 24, speed: 0.3, phase: 0 },
        { x: 0.92, y: 0.2, size: 20, speed: 0.25, phase: 1 },
        { x: 0.05, y: 0.7, size: 18, speed: 0.35, phase: 2 },
        { x: 0.95, y: 0.65, size: 22, speed: 0.28, phase: 3 },
        { x: 0.15, y: 0.4, size: 16, speed: 0.32, phase: 4 },
        { x: 0.85, y: 0.45, size: 14, speed: 0.38, phase: 5 },
      ];

      positions.forEach((p) => {
        floatingElements.push({
          baseX: p.x * rect.width,
          baseY: p.y * rect.height,
          x: p.x * rect.width,
          y: p.y * rect.height,
          size: p.size,
          speed: p.speed,
          phase: p.phase,
          type: Math.random() > 0.5 ? 'shield' : 'lock',
          alpha: 0.25 + Math.random() * 0.15,
        });
      });

      // Initialize glow orbs
      glowOrbs.length = 0;
      for (let i = 0; i < 12; i++) {
        glowOrbs.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          baseX: Math.random() * rect.width,
          baseY: Math.random() * rect.height,
          radius: 3 + Math.random() * 4,
          speed: 0.2 + Math.random() * 0.3,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() > 0.6 ? 'green' : 'purple',
        });
      }
    };

    // Draw shield icon
    const drawShield = (x, y, size, alpha) => {
      ctx.save();
      ctx.translate(x - size/2, y - size/2);
      ctx.scale(size / 24, size / 24);
      ctx.beginPath();
      ctx.moveTo(12, 2);
      ctx.lineTo(4, 6);
      ctx.lineTo(4, 12);
      ctx.bezierCurveTo(4, 16, 8, 20, 12, 22);
      ctx.bezierCurveTo(16, 20, 20, 16, 20, 12);
      ctx.lineTo(20, 6);
      ctx.closePath();
      ctx.strokeStyle = `rgba(34, 197, 94, ${alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    // Draw lock icon
    const drawLock = (x, y, size, alpha) => {
      ctx.save();
      ctx.translate(x - size/2, y - size/2);
      ctx.scale(size / 24, size / 24);

      // Lock body
      ctx.beginPath();
      ctx.roundRect(6, 11, 12, 10, 2);
      ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Lock shackle
      ctx.beginPath();
      ctx.arc(12, 8, 4, Math.PI, 0, false);
      ctx.lineTo(16, 11);
      ctx.moveTo(8, 11);
      ctx.lineTo(8, 8);
      ctx.stroke();

      ctx.restore();
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      time += 0.016;

      ctx.clearRect(0, 0, width, height);

      // Draw connection lines between floating elements
      ctx.lineWidth = 1;
      for (let i = 0; i < floatingElements.length; i++) {
        for (let j = i + 1; j < floatingElements.length; j++) {
          const el1 = floatingElements[i];
          const el2 = floatingElements[j];
          const dist = Math.hypot(el2.x - el1.x, el2.y - el1.y);
          if (dist < 300) {
            const alpha = (1 - dist / 300) * 0.08;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(el1.x, el1.y);
            ctx.lineTo(el2.x, el2.y);
            ctx.stroke();
          }
        }
      }

      // Update and draw glow orbs
      glowOrbs.forEach((orb) => {
        orb.x = orb.baseX + Math.sin(time * orb.speed + orb.phase) * 30;
        orb.y = orb.baseY + Math.cos(time * orb.speed * 0.7 + orb.phase) * 20;

        const pulseAlpha = 0.2 + Math.sin(time * 2 + orb.phase) * 0.1;
        const pulseSize = orb.radius + Math.sin(time * 1.5 + orb.phase) * 2;

        // Outer glow
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, pulseSize * 3);
        if (orb.color === 'green') {
          gradient.addColorStop(0, `rgba(34, 197, 94, ${pulseAlpha})`);
          gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
        } else {
          gradient.addColorStop(0, `rgba(139, 92, 246, ${pulseAlpha})`);
          gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
        }
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, pulseSize * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, pulseSize * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = orb.color === 'green'
          ? `rgba(34, 197, 94, ${pulseAlpha * 2})`
          : `rgba(139, 92, 246, ${pulseAlpha * 2})`;
        ctx.fill();
      });

      // Update and draw floating elements
      floatingElements.forEach((el) => {
        el.x = el.baseX + Math.sin(time * el.speed + el.phase) * 15;
        el.y = el.baseY + Math.cos(time * el.speed * 0.8 + el.phase) * 10;

        const pulseAlpha = el.alpha + Math.sin(time * 1.5 + el.phase) * 0.08;

        if (el.type === 'shield') {
          drawShield(el.x, el.y, el.size, pulseAlpha);
        } else {
          drawLock(el.x, el.y, el.size, pulseAlpha);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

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
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

export function Hero() {
  return (
    <section className="relative pt-32 pb-16 px-6 overflow-hidden">
      {/* Floating security elements */}
      <FloatingSecurityElements />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Announcement Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-8">
          <span className="w-2 h-4 bg-primary animate-blink rounded-sm" />
          <span className="font-mono text-xs text-white/60">GitHub App • CI/CD Security</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-6 leading-[1.1]">
          Crash tests for agents
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Detects unsafe tool permissions and policy regressions and blocks merges when the risk is real.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="#"
            className="bg-primary text-black px-8 py-3 rounded-xl font-mono text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            Install GitHub App
          </a>
          <Link
            to="/video"
            className="border border-white/10 bg-white/5 px-8 py-3 rounded-xl font-mono text-sm text-white hover:bg-white/10 transition-colors"
          >
            Watch Demo
          </Link>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {["GitHub Check", "Risk Grade A-F", "Policy Diff", "Test Suite", "Block Merges"].map(
            (item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.02] font-mono text-xs text-white/50"
              >
                {item}
              </span>
            )
          )}
        </div>
      </div>

      {/* Terminal Demo */}
      <div className="relative max-w-6xl mx-auto mt-16 flex justify-center px-4">
        <Terminal />
      </div>
    </section>
  );
}

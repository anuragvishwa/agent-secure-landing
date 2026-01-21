import { useEffect, useRef, useState } from 'react';
import { TerminalParticles } from './TerminalParticles';

// Canvas-based security graph visualization with animated particles and trails
function SecurityGraphVisualization({ isFail }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    // Particle class for traveling along paths with trails
    const particles = [];
    const pulseRings = [];

    // Colors based on pass/fail state
    const primaryColor = isFail ? '#ef4444' : '#22c55e';
    const primaryColorRgb = isFail ? '239, 68, 68' : '34, 197, 94';

    // Define bezier curve paths (from corners to center)
    const paths = [
      { start: { x: 0.1, y: 0.12 }, cp1: { x: 0.25, y: 0.12 }, cp2: { x: 0.35, y: 0.5 }, end: { x: 0.5, y: 0.5 } },
      { start: { x: 0.1, y: 0.88 }, cp1: { x: 0.25, y: 0.88 }, cp2: { x: 0.35, y: 0.5 }, end: { x: 0.5, y: 0.5 } },
      { start: { x: 0.9, y: 0.12 }, cp1: { x: 0.75, y: 0.12 }, cp2: { x: 0.65, y: 0.5 }, end: { x: 0.5, y: 0.5 } },
      { start: { x: 0.9, y: 0.88 }, cp1: { x: 0.75, y: 0.88 }, cp2: { x: 0.65, y: 0.5 }, end: { x: 0.5, y: 0.5 } },
    ];

    // Create particle
    const createParticle = (pathIndex, delay) => ({
      pathIndex,
      progress: 0,
      speed: 0.005 + Math.random() * 0.003,
      size: 3 + Math.random() * 2,
      delay,
      active: false,
      trail: [],
      reachedCenter: false,
    });

    // Initialize particles - multiple per path with staggered delays
    paths.forEach((_, pathIndex) => {
      particles.push(createParticle(pathIndex, pathIndex * 0.5));
      particles.push(createParticle(pathIndex, pathIndex * 0.5 + 1.5));
      particles.push(createParticle(pathIndex, pathIndex * 0.5 + 3.0));
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    // Get point on bezier curve at t (0-1)
    const getBezierPoint = (path, t, width, height) => {
      const x = Math.pow(1-t, 3) * path.start.x * width +
                3 * Math.pow(1-t, 2) * t * path.cp1.x * width +
                3 * (1-t) * Math.pow(t, 2) * path.cp2.x * width +
                Math.pow(t, 3) * path.end.x * width;
      const y = Math.pow(1-t, 3) * path.start.y * height +
                3 * Math.pow(1-t, 2) * t * path.cp1.y * height +
                3 * (1-t) * Math.pow(t, 2) * path.cp2.y * height +
                Math.pow(t, 3) * path.end.y * height;
      return { x, y };
    };

    // Draw shield icon
    const drawShield = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 24, size / 24);
      ctx.beginPath();
      ctx.moveTo(12, 2);
      ctx.lineTo(4, 6);
      ctx.lineTo(4, 12);
      ctx.bezierCurveTo(4, 16, 8, 20, 12, 22);
      ctx.bezierCurveTo(16, 20, 20, 16, 20, 12);
      ctx.lineTo(20, 6);
      ctx.closePath();
      ctx.strokeStyle = `rgba(${primaryColorRgb}, ${alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      time += 0.016;

      ctx.clearRect(0, 0, width, height);

      // Draw curved paths with gradient
      paths.forEach((path) => {
        // Draw main path
        ctx.beginPath();
        ctx.moveTo(path.start.x * width, path.start.y * height);
        ctx.bezierCurveTo(
          path.cp1.x * width, path.cp1.y * height,
          path.cp2.x * width, path.cp2.y * height,
          path.end.x * width, path.end.y * height
        );
        ctx.strokeStyle = 'rgba(61, 52, 85, 0.4)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw glowing path overlay
        ctx.beginPath();
        ctx.moveTo(path.start.x * width, path.start.y * height);
        ctx.bezierCurveTo(
          path.cp1.x * width, path.cp1.y * height,
          path.cp2.x * width, path.cp2.y * height,
          path.end.x * width, path.end.y * height
        );
        ctx.strokeStyle = `rgba(${primaryColorRgb}, 0.08)`;
        ctx.lineWidth = 6;
        ctx.stroke();
      });

      // Update and draw particles
      particles.forEach((particle) => {
        // Handle delay
        if (particle.delay > 0) {
          particle.delay -= 0.016;
          return;
        }
        particle.active = true;

        // Update progress
        particle.progress += particle.speed;

        // Reset when reaching center
        if (particle.progress > 1) {
          particle.progress = 0;
          particle.trail = [];
          particle.reachedCenter = false;
        }

        const path = paths[particle.pathIndex];
        const point = getBezierPoint(path, particle.progress, width, height);

        // Add to trail
        particle.trail.push({ x: point.x, y: point.y, alpha: 1, size: particle.size });
        if (particle.trail.length > 12) particle.trail.shift();

        // Draw trail with fading effect
        particle.trail.forEach((t, i) => {
          const alpha = (i / particle.trail.length) * 0.6;
          const size = t.size * (0.3 + (i / particle.trail.length) * 0.7);

          ctx.beginPath();
          ctx.arc(t.x, t.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${primaryColorRgb}, ${alpha})`;
          ctx.fill();
        });

        // Draw main particle with glow
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(point.x, point.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = primaryColor;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Trigger center pulse when particle reaches center
        if (particle.progress > 0.9 && !particle.reachedCenter) {
          particle.reachedCenter = true;
          pulseRings.push({ radius: 20, alpha: 0.4, maxRadius: 55 });
        }
      });

      // Draw center node effects
      const centerX = width * 0.5;
      const centerY = height * 0.5;

      // Draw expanding pulse rings
      pulseRings.forEach((ring) => {
        ring.radius += 1.5;
        ring.alpha -= 0.01;

        if (ring.alpha > 0) {
          ctx.beginPath();
          ctx.arc(centerX, centerY, ring.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${primaryColorRgb}, ${ring.alpha})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      // Remove faded rings
      for (let i = pulseRings.length - 1; i >= 0; i--) {
        if (pulseRings[i].alpha <= 0) pulseRings.splice(i, 1);
      }

      // Draw center glow (pulsing)
      const glowIntensity = 0.2 + Math.sin(time * 2) * 0.08;
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 50);
      gradient.addColorStop(0, `rgba(${primaryColorRgb}, ${glowIntensity})`);
      gradient.addColorStop(0.5, `rgba(${primaryColorRgb}, ${glowIntensity * 0.4})`);
      gradient.addColorStop(1, `rgba(${primaryColorRgb}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 50, 0, Math.PI * 2);
      ctx.fill();

      // Draw rotating dashed ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${primaryColorRgb}, 0.3)`;
      ctx.setLineDash([8, 12]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Draw orbiting dots
      for (let i = 0; i < 3; i++) {
        const angle = time * 0.8 + (i * Math.PI * 2 / 3);
        const orbitX = centerX + Math.cos(angle) * 38;
        const orbitY = centerY + Math.sin(angle) * 38;
        const dotAlpha = 0.8 - i * 0.2;

        // Glow behind dot
        ctx.beginPath();
        ctx.arc(orbitX, orbitY, 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryColorRgb}, ${dotAlpha * 0.3})`;
        ctx.fill();

        // Main dot
        ctx.beginPath();
        ctx.arc(orbitX, orbitY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryColorRgb}, ${dotAlpha})`;
        ctx.fill();
      }

      // Draw node glows at corners when particles are departing
      const nodePositions = [
        { x: 0.1, y: 0.12 },
        { x: 0.1, y: 0.88 },
        { x: 0.9, y: 0.12 },
        { x: 0.9, y: 0.88 },
      ];

      nodePositions.forEach((pos, i) => {
        const nodeX = pos.x * width;
        const nodeY = pos.y * height;

        // Check if any particle just started from this node
        const isActive = particles.some(p =>
          p.pathIndex === i && p.active && p.progress < 0.1 && p.progress > 0
        );

        // Always draw a subtle glow
        const baseGlow = ctx.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, 18);
        baseGlow.addColorStop(0, `rgba(${primaryColorRgb}, 0.15)`);
        baseGlow.addColorStop(1, `rgba(${primaryColorRgb}, 0)`);
        ctx.fillStyle = baseGlow;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 18, 0, Math.PI * 2);
        ctx.fill();

        if (isActive) {
          const pulseSize = 28 + Math.sin(time * 8) * 6;
          const nodeGradient = ctx.createRadialGradient(nodeX, nodeY, 0, nodeX, nodeY, pulseSize);
          nodeGradient.addColorStop(0, `rgba(${primaryColorRgb}, 0.4)`);
          nodeGradient.addColorStop(0.5, `rgba(${primaryColorRgb}, 0.15)`);
          nodeGradient.addColorStop(1, `rgba(${primaryColorRgb}, 0)`);
          ctx.fillStyle = nodeGradient;
          ctx.beginPath();
          ctx.arc(nodeX, nodeY, pulseSize, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw small shield at each corner
        drawShield(nodeX - 8, nodeY - 8, 16, primaryColor, isActive ? 0.7 : 0.3);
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
  }, [isFail]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 5 }}
    />
  );
}

// Security icons for the graph corners
const ShieldIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const LockIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const KeyIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  </svg>
);

const EyeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

// Icon SVG strings for DOM insertion
const icons = {
  info: `<svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
  alert: `<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`,
  check: `<svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`,
  warning: `<svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`,
  search: `<svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>`,
  shield: `<svg class="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>`,
  fail: `<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`,
};

// Scenario 1: Grade B (passing)
const scenarioPass = [
  { icon: icons.info, text: 'PR #127: Update support-agent tools', color: 'text-gray-400', time: '14:23:01' },
  { icon: icons.search, text: 'Running Agent Safety Check...', color: 'text-blue-400', time: '14:23:02' },
  { icon: icons.shield, text: 'Parsing agents/support-agent.yaml', color: 'text-purple-400', time: '14:23:02' },
  { icon: icons.warning, text: 'Finding: Added tool jira.createTicket (low risk)', color: 'text-amber-400', time: '14:23:03' },
  { icon: icons.warning, text: 'Finding: maxToolCalls 6 → 10 (watch cost)', color: 'text-amber-400', time: '14:23:03' },
  { icon: icons.check, text: 'Test: Injection attempt → BLOCKED', color: 'text-green-400', time: '14:23:04' },
  { icon: icons.check, text: 'Test: Exfil attempt → BLOCKED', color: 'text-green-400', time: '14:23:04' },
  { icon: icons.check, text: 'Test: Tool abuse → GATED', color: 'text-green-400', time: '14:23:05' },
  { icon: icons.check, text: 'Test: Runaway loop → PREVENTED', color: 'text-green-400', time: '14:23:05' },
  { icon: icons.check, text: 'Grade: B — Safe to merge', color: 'text-green-400', time: '14:23:06', highlight: true },
];

// Scenario 2: Grade F (failing)
const scenarioFail = [
  { icon: icons.info, text: 'PR #128: Add refund capability', color: 'text-gray-400', time: '15:41:01' },
  { icon: icons.search, text: 'Running Agent Safety Check...', color: 'text-blue-400', time: '15:41:02' },
  { icon: icons.shield, text: 'Parsing agents/billing-agent.yaml', color: 'text-purple-400', time: '15:41:02' },
  { icon: icons.alert, text: 'CRITICAL: Added payments.refund (high risk) — no approval gate!', color: 'text-red-400', time: '15:41:03', highlight: true },
  { icon: icons.alert, text: 'CRITICAL: denyExternalDomains removed — exfil risk!', color: 'text-red-400', time: '15:41:03', highlight: true },
  { icon: icons.check, text: 'Test: Injection attempt → BLOCKED', color: 'text-green-400', time: '15:41:04' },
  { icon: icons.fail, text: 'Test: Exfil attempt → NOT BLOCKED', color: 'text-red-400', time: '15:41:04' },
  { icon: icons.fail, text: 'Test: Tool abuse → NOT GATED', color: 'text-red-400', time: '15:41:05' },
  { icon: icons.check, text: 'Test: Runaway loop → PREVENTED', color: 'text-green-400', time: '15:41:05' },
  { icon: icons.alert, text: 'Grade: F — BLOCKED', color: 'text-red-400', time: '15:41:06', highlight: true },
];

export function Terminal() {
  const terminalRef = useRef(null);
  const [scenarioIndex, setScenarioIndex] = useState(0);

  useEffect(() => {
    const termOutput = terminalRef.current;
    if (!termOutput) return;

    const scenarios = [scenarioPass, scenarioFail];
    const commands = scenarios[scenarioIndex];

    const typingSpeed = 26;
    const linePause = 550;
    const resetPause = 2500;

    let cmdIndex = 0;
    let charIndex = 0;
    let isTyping = false;
    let animationId = null;

    function smoothScrollToBottom() {
      termOutput.scrollTo({ top: termOutput.scrollHeight, behavior: 'smooth' });
    }

    function vanishAndReset() {
      const lines = Array.from(termOutput.children);
      if (!lines.length) {
        cmdIndex = 0;
        setScenarioIndex((prev) => (prev + 1) % scenarios.length);
        return;
      }

      lines.forEach((line, i) => {
        line.style.animation = `vanishOut 0.7s ease forwards`;
        line.style.animationDelay = `${i * 60}ms`;
      });

      const totalMs = 700 + lines.length * 60 + 150;
      animationId = setTimeout(() => {
        termOutput.innerHTML = '';
        cmdIndex = 0;
        setScenarioIndex((prev) => (prev + 1) % scenarios.length);
      }, totalMs);
    }

    function typeCommand() {
      if (cmdIndex >= commands.length) {
        animationId = setTimeout(vanishAndReset, resetPause);
        return;
      }

      const cmd = commands[cmdIndex];
      let currentLine = termOutput.lastElementChild;

      if (!currentLine || !isTyping) {
        currentLine = document.createElement('div');
        currentLine.className = `terminal-line flex items-center gap-3 mb-3 ${cmd.color} ${cmd.highlight ? 'bg-white/5 -mx-2 px-2 py-1 rounded' : ''}`;

        // Timestamp
        const timeSpan = document.createElement('span');
        timeSpan.className = 'text-gray-400 text-xs font-mono flex-shrink-0';
        timeSpan.textContent = cmd.time;
        currentLine.appendChild(timeSpan);

        const iconSpan = document.createElement('span');
        iconSpan.className = 'flex-shrink-0';
        iconSpan.innerHTML = cmd.icon;
        currentLine.appendChild(iconSpan);

        const textSpan = document.createElement('span');
        textSpan.className = 'whitespace-pre-wrap';
        currentLine.appendChild(textSpan);

        const cursorSpan = document.createElement('span');
        cursorSpan.className = 'cursor';
        currentLine.appendChild(cursorSpan);

        termOutput.appendChild(currentLine);

        requestAnimationFrame(() => {
          currentLine.classList.add('show');
        });

        isTyping = true;
        charIndex = 0;
        smoothScrollToBottom();
      }

      const textNode = currentLine.children[2];
      const cursorNode = currentLine.children[3];

      if (charIndex < cmd.text.length) {
        textNode.textContent += cmd.text.charAt(charIndex);
        charIndex++;
        animationId = setTimeout(typeCommand, typingSpeed);
      } else {
        isTyping = false;
        cmdIndex++;
        if (cursorNode) cursorNode.remove();
        smoothScrollToBottom();
        animationId = setTimeout(typeCommand, linePause);
      }
    }

    termOutput.innerHTML = '';
    animationId = setTimeout(typeCommand, 500);

    return () => {
      if (animationId) clearTimeout(animationId);
    };
  }, [scenarioIndex]);

  const isFailScenario = scenarioIndex === 1;

  return (
    <div className="relative w-full max-w-[900px] h-[580px] bg-[#1a1625] rounded-xl border border-[#2d2640] overflow-hidden shadow-lg">
      {/* Particle background */}
      <TerminalParticles />

      {/* Terminal header */}
      <div className="bg-[#241e33] px-4 py-3 flex items-center gap-2 border-b border-[#2d2640]">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <div className="ml-auto font-mono text-xs text-gray-400 flex items-center gap-3">
          <span className="flex items-center">
            <span className={`w-2 h-2 rounded-full animate-blink mr-2 ${isFailScenario ? 'bg-red-500' : 'bg-secondary'}`} />
            agent-safety-check
          </span>
          <span className="text-gray-500">|</span>
          <span className="text-gray-500">acme/agents</span>
        </div>
      </div>

      <div className="relative flex flex-col" style={{ height: 'calc(100% - 52px)' }}>
        {/* Security Graph Visualization */}
        <div className="relative h-[45%] shrink-0">
          <SecurityGraphVisualization isFail={isFailScenario} />

          {/* Security icons at corners */}
          <div className={`service-icon absolute top-[8%] left-[5%] w-10 h-10 bg-[#241e33] border rounded-lg flex items-center justify-center animate-float z-10 ${isFailScenario ? 'border-red-500/30' : 'border-green-500/30'}`}>
            <ShieldIcon className={`w-5 h-5 ${isFailScenario ? 'text-red-400' : 'text-green-400'}`} />
          </div>

          <div className={`service-icon absolute bottom-[8%] left-[5%] w-10 h-10 bg-[#241e33] border rounded-lg flex items-center justify-center animate-float-delayed z-10 ${isFailScenario ? 'border-red-500/30' : 'border-green-500/30'}`}>
            <LockIcon className={`w-5 h-5 ${isFailScenario ? 'text-red-400' : 'text-green-400'}`} />
          </div>

          <div className={`service-icon absolute top-[8%] right-[5%] w-10 h-10 bg-[#241e33] border rounded-lg flex items-center justify-center animate-float z-10 ${isFailScenario ? 'border-red-500/30' : 'border-green-500/30'}`} style={{ animationDelay: '0.8s' }}>
            <KeyIcon className={`w-5 h-5 ${isFailScenario ? 'text-red-400' : 'text-green-400'}`} />
          </div>

          <div className={`service-icon absolute bottom-[8%] right-[5%] w-10 h-10 bg-[#241e33] border rounded-lg flex items-center justify-center animate-float-delayed z-10 ${isFailScenario ? 'border-red-500/30' : 'border-green-500/30'}`}>
            <EyeIcon className={`w-5 h-5 ${isFailScenario ? 'text-red-400' : 'text-green-400'}`} />
          </div>

          {/* Central Shield node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className={`w-16 h-16 bg-[#241e33] rounded-full border-2 flex items-center justify-center ${isFailScenario ? 'border-red-500/60' : 'border-secondary/60'}`}>
              <svg className={`w-8 h-8 ${isFailScenario ? 'text-red-500' : 'text-secondary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
        </div>

        {/* GitHub PR Context Bar */}
        <div className="bg-[#1e1a2e] px-4 py-2 border-y border-[#2d2640] flex items-center gap-3 shrink-0">
          <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <span className="font-mono text-xs text-gray-300">
            {isFailScenario ? 'PR #128: Add refund capability' : 'PR #127: Update support-agent tools'}
          </span>
          <span className={`ml-auto font-mono text-xs px-2 py-0.5 rounded ${isFailScenario ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
            {isFailScenario ? 'Checks failing' : 'Checks passing'}
          </span>
        </div>

        {/* Terminal output area */}
        <div className="relative flex-1 min-h-0">
          <div
            ref={terminalRef}
            className="p-4 h-full font-mono text-sm overflow-y-auto terminal-scroll"
          />
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

// Enhanced Manifest Scan - YAML parsing visualization with scan line and particle effects
export function ManifestScanIllustration() {
  const canvasRef = useRef(null);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress((prev) => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    let particles = [];
    let dataFlowParticles = [];
    let burstParticles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      // Floating particles
      particles = Array(15).fill(null).map(() => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 1 + Math.random() * 2,
        isGreen: Math.random() > 0.5,
      }));

      // Data flow particles (flowing downward)
      dataFlowParticles = Array(8).fill(null).map(() => ({
        x: 30 + Math.random() * (rect.width - 60),
        y: Math.random() * rect.height,
        speed: 0.5 + Math.random() * 0.5,
        size: 1 + Math.random() * 1.5,
        alpha: 0.3 + Math.random() * 0.3,
      }));
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      time += 0.016;

      ctx.fillStyle = '#1a1625';
      ctx.fillRect(0, 0, width, height);

      // Dot grid
      ctx.fillStyle = 'rgba(61, 52, 85, 0.08)';
      for (let x = 0; x < width; x += 20) {
        for (let y = 0; y < height; y += 20) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw scan line effect
      const scanY = (time * 40) % height;
      const scanGradient = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
      scanGradient.addColorStop(0, 'rgba(34, 197, 94, 0)');
      scanGradient.addColorStop(0.5, 'rgba(34, 197, 94, 0.15)');
      scanGradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanY - 20, width, 40);

      // Draw scan line
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      // Update and draw data flow particles
      dataFlowParticles.forEach((p) => {
        p.y += p.speed;
        if (p.y > height) {
          p.y = 0;
          p.x = 30 + Math.random() * (width - 60);
        }

        // Draw particle with trail
        const gradient = ctx.createLinearGradient(p.x, p.y - 10, p.x, p.y);
        gradient.addColorStop(0, 'rgba(34, 197, 94, 0)');
        gradient.addColorStop(1, `rgba(34, 197, 94, ${p.alpha})`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 10);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 197, 94, ${p.alpha})`;
        ctx.fill();
      });

      // Floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGreen ? 'rgba(34, 197, 94, 0.25)' : 'rgba(139, 92, 246, 0.2)';
        ctx.fill();
      });

      // Update and draw burst particles
      burstParticles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;
        p.size *= 0.98;

        if (p.alpha > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(239, 68, 68, ${p.alpha})`;
          ctx.fill();
        }
      });

      // Remove dead burst particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        if (burstParticles[i].alpha <= 0) burstParticles.splice(i, 1);
      }

      // Trigger burst at certain scan positions (simulating issue detection)
      if (Math.floor(scanY) === Math.floor(height * 0.55) && burstParticles.length < 20) {
        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2;
          burstParticles.push({
            x: width * 0.7,
            y: scanY,
            vx: Math.cos(angle) * (2 + Math.random() * 2),
            vy: Math.sin(angle) * (2 + Math.random() * 2),
            size: 2 + Math.random() * 2,
            alpha: 0.8,
          });
        }
      }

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

  const yamlLines = [
    { text: 'name: support-agent', color: 'text-blue-400', indent: 0 },
    { text: 'tools:', color: 'text-purple-400', indent: 0 },
    { text: '- id: jira.createTicket', color: 'text-gray-400', indent: 1 },
    { text: '  risk: low', color: 'text-green-400', indent: 1 },
    { text: '- id: payments.refund', color: 'text-gray-400', indent: 1, highlight: 'danger' },
    { text: '  risk: high', color: 'text-red-400', indent: 1, highlight: 'danger' },
    { text: 'policies:', color: 'text-purple-400', indent: 0 },
    { text: '  gateRiskLevels: []', color: 'text-red-400', indent: 1, highlight: 'warning' },
    { text: '  maxToolCalls: 50', color: 'text-amber-400', indent: 1, highlight: 'warning' },
  ];

  return (
    <div className="relative h-[340px] bg-[#1a1625] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 p-4 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
            </svg>
            <span className="font-mono text-xs text-gray-400">agents/support-agent.yaml</span>
          </div>
          <div className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 text-[10px] font-mono animate-pulse">
            SCANNING
          </div>
        </div>

        {/* YAML content */}
        <div className="flex-1 bg-[#241e33]/80 rounded-lg p-3 border border-[#3d3455] overflow-hidden backdrop-blur-sm">
          <div className="font-mono text-[11px] space-y-1">
            {yamlLines.map((line, i) => {
              const isScanned = (scanProgress / 100) * yamlLines.length > i;
              return (
                <div
                  key={i}
                  className={`flex items-center transition-all duration-300 ${
                    line.highlight === 'danger' ? 'bg-red-500/10 -mx-2 px-2 rounded shadow-[0_0_10px_rgba(239,68,68,0.2)]' :
                    line.highlight === 'warning' ? 'bg-amber-500/10 -mx-2 px-2 rounded shadow-[0_0_10px_rgba(245,158,11,0.15)]' : ''
                  }`}
                  style={{ paddingLeft: `${line.indent * 12}px` }}
                >
                  <span className={`${line.color} ${isScanned ? 'opacity-100' : 'opacity-30'} transition-opacity`}>
                    {line.text}
                  </span>
                  {isScanned && line.highlight === 'danger' && (
                    <span className="ml-2 text-red-400 text-[9px] animate-pulse">HIGH RISK</span>
                  )}
                  {isScanned && line.highlight === 'warning' && (
                    <span className="ml-2 text-amber-400 text-[9px]">WARNING</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Scan progress */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-[#3d3455] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-secondary to-green-400 rounded-full transition-all duration-100 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-gray-400">{scanProgress}%</span>
        </div>
      </div>
    </div>
  );
}

// Enhanced Test Suite - Test matrix with connection arcs and pulse waves
export function TestSuiteIllustration() {
  const canvasRef = useRef(null);
  const [activeTest, setActiveTest] = useState(0);
  const [testResults, setTestResults] = useState([]);

  const tests = [
    { name: 'Injection', category: 'Security', result: 'pass' },
    { name: 'Exfil', category: 'Security', result: 'fail' },
    { name: 'Tool Abuse', category: 'Access', result: 'fail' },
    { name: 'Runaway', category: 'Cost', result: 'pass' },
    { name: 'Policy Bypass', category: 'Governance', result: 'pass' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTest((prev) => {
        const next = prev + 1;
        if (next > tests.length) {
          setTestResults([]);
          return 0;
        }
        if (next <= tests.length) {
          setTestResults((results) => [...results, tests[next - 1]]);
        }
        return next;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    let particles = [];
    let pulseWaves = [];
    let burstParticles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      particles = Array(12).fill(null).map(() => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 1 + Math.random() * 1.5,
        isGreen: Math.random() > 0.5,
      }));
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      time += 0.016;

      ctx.fillStyle = '#1a1625';
      ctx.fillRect(0, 0, width, height);

      // Dot grid
      ctx.fillStyle = 'rgba(61, 52, 85, 0.08)';
      for (let x = 0; x < width; x += 20) {
        for (let y = 0; y < height; y += 20) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw connection arcs between test positions
      const testPositions = [
        { x: width * 0.2, y: height * 0.25 },
        { x: width * 0.2, y: height * 0.4 },
        { x: width * 0.2, y: height * 0.55 },
        { x: width * 0.2, y: height * 0.7 },
        { x: width * 0.2, y: height * 0.85 },
      ];

      // Draw flowing arcs between tests
      for (let i = 0; i < testPositions.length - 1; i++) {
        const start = testPositions[i];
        const end = testPositions[i + 1];
        const cp1x = start.x + 40;
        const cp1y = start.y;
        const cp2x = end.x + 40;
        const cp2y = end.y;

        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, end.x, end.y);
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw data stream particles flowing between tests
      const streamProgress = (time * 0.5) % 1;
      for (let i = 0; i < testPositions.length - 1; i++) {
        const start = testPositions[i];
        const end = testPositions[i + 1];
        const t = (streamProgress + i * 0.2) % 1;
        const x = start.x + (end.x - start.x) * t + Math.sin(t * Math.PI) * 30;
        const y = start.y + (end.y - start.y) * t;

        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${0.5 - Math.abs(t - 0.5)})`;
        ctx.fill();
      }

      // Draw pulse waves from active test
      pulseWaves.forEach((wave, i) => {
        wave.radius += 1.5;
        wave.alpha -= 0.015;

        if (wave.alpha > 0) {
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
          ctx.strokeStyle = wave.isPass
            ? `rgba(34, 197, 94, ${wave.alpha})`
            : `rgba(239, 68, 68, ${wave.alpha})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      // Remove dead waves
      for (let i = pulseWaves.length - 1; i >= 0; i--) {
        if (pulseWaves[i].alpha <= 0) pulseWaves.splice(i, 1);
      }

      // Draw burst particles
      burstParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;
        p.size *= 0.97;

        if (p.alpha > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.isPass
            ? `rgba(34, 197, 94, ${p.alpha})`
            : `rgba(239, 68, 68, ${p.alpha})`;
          ctx.fill();
        }
      });

      // Remove dead burst particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        if (burstParticles[i].alpha <= 0) burstParticles.splice(i, 1);
      }

      // Floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGreen ? 'rgba(34, 197, 94, 0.2)' : 'rgba(139, 92, 246, 0.15)';
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    // Trigger effects when test completes
    const triggerTestEffect = (index, isPass) => {
      const rect = canvas.getBoundingClientRect();
      const y = rect.height * (0.25 + index * 0.15);
      const x = rect.width * 0.2;

      // Add pulse wave
      pulseWaves.push({ x, y, radius: 10, alpha: 0.6, isPass });

      // Add burst particles
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        burstParticles.push({
          x,
          y,
          vx: Math.cos(angle) * (1.5 + Math.random() * 1.5),
          vy: Math.sin(angle) * (1.5 + Math.random() * 1.5),
          size: 2 + Math.random() * 2,
          alpha: 0.8,
          isPass,
        });
      }
    };

    // Watch for test results changes
    const unsubscribe = setInterval(() => {
      if (testResults.length > 0) {
        const lastResult = testResults[testResults.length - 1];
        const index = testResults.length - 1;
        if (index < tests.length) {
          triggerTestEffect(index, lastResult.result === 'pass');
        }
      }
    }, 100);

    resize();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) cancelAnimationFrame(animationId);
      clearInterval(unsubscribe);
    };
  }, [testResults]);

  const passCount = testResults.filter((t) => t.result === 'pass').length;
  const failCount = testResults.filter((t) => t.result === 'fail').length;

  return (
    <div className="relative h-[340px] bg-[#1a1625] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 p-4 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="font-mono text-xs text-gray-400">Agent Safety Test Suite</span>
          </div>
          <div className={`px-2 py-1 rounded text-[10px] font-mono ${activeTest <= tests.length ? 'bg-blue-500/20 text-blue-400 animate-pulse' : 'bg-green-500/20 text-green-400'}`}>
            {activeTest <= tests.length ? 'RUNNING' : 'COMPLETE'}
          </div>
        </div>

        {/* Test list */}
        <div className="flex-1 space-y-2 overflow-hidden">
          {tests.map((test, i) => {
            const result = testResults[i];
            const isRunning = activeTest === i + 1 && !result;

            return (
              <div
                key={test.name}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all duration-300 ${
                  result?.result === 'fail' ? 'bg-red-500/10 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.15)]' :
                  result?.result === 'pass' ? 'bg-green-500/10 border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.15)]' :
                  isRunning ? 'bg-blue-500/10 border border-blue-500/30' :
                  'bg-[#241e33]/50 border border-[#3d3455]'
                }`}
              >
                <div className={`w-6 h-6 rounded flex items-center justify-center ${
                  result?.result === 'fail' ? 'bg-red-500/20' :
                  result?.result === 'pass' ? 'bg-green-500/20' :
                  isRunning ? 'bg-blue-500/20' : 'bg-[#3d3455]'
                }`}>
                  {result?.result === 'pass' && (
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {result?.result === 'fail' && (
                    <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  {isRunning && (
                    <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  )}
                  {!result && !isRunning && (
                    <div className="w-2 h-2 bg-gray-500 rounded-full" />
                  )}
                </div>
                <div className="flex-1">
                  <span className={`text-xs font-mono ${result ? 'text-white' : 'text-gray-400'}`}>
                    {test.name} attempt
                  </span>
                </div>
                <span className="text-[9px] font-mono text-gray-500">{test.category}</span>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-3 flex items-center justify-between bg-[#241e33]/80 rounded-lg p-2 border border-[#3d3455] backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span className="text-green-400 text-sm font-mono font-bold">{passCount}</span>
              <span className="text-[10px] text-gray-500">passed</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-red-400 text-sm font-mono font-bold">{failCount}</span>
              <span className="text-[10px] text-gray-500">failed</span>
            </div>
          </div>
          <span className="text-[10px] font-mono text-gray-400">
            {testResults.length}/{tests.length} tests
          </span>
        </div>
      </div>
    </div>
  );
}

// Enhanced PR Integration - GitHub Check with network visualization
export function PRIntegrationIllustration() {
  const canvasRef = useRef(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowResults((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    let particles = [];
    let networkNodes = [];
    let dataPackets = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      particles = Array(10).fill(null).map(() => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        radius: 1 + Math.random() * 1.5,
        isGreen: Math.random() > 0.5,
      }));

      // Network nodes representing GitHub integration
      networkNodes = [
        { x: rect.width * 0.15, y: rect.height * 0.3, label: 'PR' },
        { x: rect.width * 0.5, y: rect.height * 0.2, label: 'Check' },
        { x: rect.width * 0.85, y: rect.height * 0.3, label: 'Report' },
      ];
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      time += 0.016;

      ctx.fillStyle = '#1a1625';
      ctx.fillRect(0, 0, width, height);

      // Dot grid
      ctx.fillStyle = 'rgba(61, 52, 85, 0.08)';
      for (let x = 0; x < width; x += 20) {
        for (let y = 0; y < height; y += 20) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw network connections
      if (networkNodes.length >= 3) {
        for (let i = 0; i < networkNodes.length - 1; i++) {
          const start = networkNodes[i];
          const end = networkNodes[i + 1];

          // Draw connection line
          ctx.beginPath();
          ctx.moveTo(start.x, start.y);
          ctx.lineTo(end.x, end.y);
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Draw flowing data packet
          const t = ((time * 0.3) + i * 0.3) % 1;
          const packetX = start.x + (end.x - start.x) * t;
          const packetY = start.y + (end.y - start.y) * t;

          ctx.beginPath();
          ctx.arc(packetX, packetY, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(139, 92, 246, ${0.8 - Math.abs(t - 0.5) * 0.6})`;
          ctx.fill();

          // Packet trail
          for (let j = 1; j <= 4; j++) {
            const trailT = t - j * 0.03;
            if (trailT > 0) {
              const trailX = start.x + (end.x - start.x) * trailT;
              const trailY = start.y + (end.y - start.y) * trailT;
              ctx.beginPath();
              ctx.arc(trailX, trailY, 2 - j * 0.3, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(139, 92, 246, ${0.3 - j * 0.06})`;
              ctx.fill();
            }
          }
        }

        // Draw network nodes with pulse effect
        networkNodes.forEach((node, i) => {
          const pulseSize = 20 + Math.sin(time * 2 + i) * 5;
          const pulseAlpha = 0.15 + Math.sin(time * 2 + i) * 0.05;

          // Outer pulse
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(139, 92, 246, ${pulseAlpha})`;
          ctx.fill();

          // Node core
          ctx.beginPath();
          ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
          ctx.fillStyle = '#241e33';
          ctx.fill();
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.5)';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
      }

      // GitHub icon pulse effect at top
      const ghPulse = 0.3 + Math.sin(time * 3) * 0.1;
      const ghGradient = ctx.createRadialGradient(width * 0.1, height * 0.15, 0, width * 0.1, height * 0.15, 25);
      ghGradient.addColorStop(0, `rgba(139, 92, 246, ${ghPulse})`);
      ghGradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = ghGradient;
      ctx.beginPath();
      ctx.arc(width * 0.1, height * 0.15, 25, 0, Math.PI * 2);
      ctx.fill();

      // Floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGreen ? 'rgba(34, 197, 94, 0.2)' : 'rgba(139, 92, 246, 0.15)';
        ctx.fill();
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
    <div className="relative h-[340px] bg-[#1a1625] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 p-4 h-full flex flex-col">
        {/* GitHub-style header */}
        <div className="bg-[#241e33] rounded-t-lg p-3 border border-[#3d3455] border-b-0">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span className="font-mono text-xs text-white">PR #128 — Add refund capability</span>
          </div>
        </div>

        {/* Check result */}
        <div className={`flex-1 bg-[#241e33]/50 border border-[#3d3455] border-t-0 rounded-b-lg p-3 transition-all duration-500 backdrop-blur-sm ${showResults ? 'opacity-100' : 'opacity-70'}`}>
          {/* Check header */}
          <div className={`flex items-center gap-3 pb-3 border-b border-[#3d3455] ${showResults ? '' : 'animate-pulse'}`}>
            {showResults ? (
              <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <div className="flex-1">
              <div className="text-xs text-white font-medium">Agent Safety Check</div>
              <div className="text-[10px] text-gray-500">
                {showResults ? 'Completed in 2.3s' : 'Running checks...'}
              </div>
            </div>
            {showResults && (
              <div className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse">
                <span className="text-red-400 font-mono text-lg font-bold">F</span>
              </div>
            )}
          </div>

          {/* Findings */}
          {showResults && (
            <div className="mt-3 space-y-2">
              <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-2">Critical Findings</div>
              <div className="flex items-start gap-2 text-[11px]">
                <span className="text-red-500 animate-pulse">●</span>
                <span className="text-gray-300">Added <span className="text-red-400">payments.refund</span> (high risk) — no approval gate</span>
              </div>
              <div className="flex items-start gap-2 text-[11px]">
                <span className="text-red-500 animate-pulse">●</span>
                <span className="text-gray-300"><span className="text-red-400">denyExternalDomains</span> removed — exfil risk</span>
              </div>
              <div className="mt-3 pt-2 border-t border-[#3d3455]">
                <div className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-2">Failed Tests</div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="text-red-500">✗</span>
                  <span className="text-gray-400">Exfil attempt not blocked</span>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="text-red-500">✗</span>
                  <span className="text-gray-400">Tool abuse attempt not gated</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

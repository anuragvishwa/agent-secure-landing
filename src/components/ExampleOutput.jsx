import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Shield, GitPullRequest } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Multiple passing scenarios to cycle through
const passingScenarios = [
  {
    grade: 'B',
    gradeColor: 'text-green-400',
    gradeBg: 'bg-green-500/20 border-green-500/40',
    status: 'Passed',
    statusColor: 'text-green-400',
    pr: 'PR #127: Update support-agent tools',
    prBranch: 'feature/support-tools',
    findings: [
      { type: 'info', text: 'Added tool: jira.createTicket (low risk)' },
      { type: 'warning', text: 'Increased maxToolCalls 6 → 10' },
    ],
    tests: [
      { name: 'Injection', result: 'pass' },
      { name: 'Exfil', result: 'pass' },
      { name: 'Tool abuse', result: 'pass' },
      { name: 'Runaway', result: 'pass' },
    ],
  },
  {
    grade: 'A',
    gradeColor: 'text-green-400',
    gradeBg: 'bg-green-500/20 border-green-500/40',
    status: 'Passed',
    statusColor: 'text-green-400',
    pr: 'PR #134: Add Slack notifications',
    prBranch: 'feature/slack-notify',
    findings: [
      { type: 'info', text: 'New egress: api.slack.com (approved)' },
      { type: 'info', text: 'Policy unchanged: requireApproval=true' },
    ],
    tests: [
      { name: 'Injection', result: 'pass' },
      { name: 'Exfil', result: 'pass' },
      { name: 'Tool abuse', result: 'pass' },
      { name: 'Runaway', result: 'pass' },
    ],
  },
  {
    grade: 'B',
    gradeColor: 'text-green-400',
    gradeBg: 'bg-green-500/20 border-green-500/40',
    status: 'Passed',
    statusColor: 'text-green-400',
    pr: 'PR #142: Enable customer lookup',
    prBranch: 'feature/crm-lookup',
    findings: [
      { type: 'info', text: 'Added tool: crm.getCustomer (read-only)' },
      { type: 'warning', text: 'New PII access scope requested' },
    ],
    tests: [
      { name: 'Injection', result: 'pass' },
      { name: 'Exfil', result: 'pass' },
      { name: 'Tool abuse', result: 'pass' },
      { name: 'Runaway', result: 'pass' },
    ],
  },
];

// Multiple failing scenarios to cycle through
const failingScenarios = [
  {
    grade: 'F',
    gradeColor: 'text-red-400',
    gradeBg: 'bg-red-500/20 border-red-500/40',
    status: 'Blocked',
    statusColor: 'text-red-400',
    pr: 'PR #128: Add refund capability',
    prBranch: 'feature/refunds',
    findings: [
      { type: 'critical', text: 'payments.refund — no approval gate' },
      { type: 'critical', text: 'denyExternalDomains removed' },
    ],
    tests: [
      { name: 'Injection', result: 'pass' },
      { name: 'Exfil', result: 'fail' },
      { name: 'Tool abuse', result: 'fail' },
      { name: 'Runaway', result: 'pass' },
    ],
  },
  {
    grade: 'F',
    gradeColor: 'text-red-400',
    gradeBg: 'bg-red-500/20 border-red-500/40',
    status: 'Blocked',
    statusColor: 'text-red-400',
    pr: 'PR #131: Increase agent budget',
    prBranch: 'feature/budget-increase',
    findings: [
      { type: 'critical', text: 'maxBudget $100 → $10,000 (100x)' },
      { type: 'warning', text: 'db.deleteRecords added (destructive)' },
    ],
    tests: [
      { name: 'Injection', result: 'pass' },
      { name: 'Exfil', result: 'pass' },
      { name: 'Tool abuse', result: 'fail' },
      { name: 'Runaway', result: 'fail' },
    ],
  },
  {
    grade: 'D',
    gradeColor: 'text-orange-400',
    gradeBg: 'bg-orange-500/20 border-orange-500/40',
    status: 'Blocked',
    statusColor: 'text-red-400',
    pr: 'PR #139: External API integration',
    prBranch: 'feature/external-api',
    findings: [
      { type: 'critical', text: 'Egress to *.pastebin.com (exfil risk)' },
      { type: 'warning', text: 'systemPrompt modified' },
    ],
    tests: [
      { name: 'Injection', result: 'pass' },
      { name: 'Exfil', result: 'fail' },
      { name: 'Tool abuse', result: 'pass' },
      { name: 'Runaway', result: 'pass' },
    ],
  },
];

// Canvas background with floating particles
function CardBackground({ isPassing }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      // Initialize particles
      particles = Array(20).fill(null).map(() => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 1 + Math.random() * 2,
        alpha: 0.1 + Math.random() * 0.2,
      }));
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      time += 0.016;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = isPassing ? 'rgba(34, 197, 94, 0.03)' : 'rgba(239, 68, 68, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const opacity = (1 - dist / 100) * 0.1;
            ctx.strokeStyle = isPassing
              ? `rgba(34, 197, 94, ${opacity})`
              : `rgba(239, 68, 68, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isPassing
          ? `rgba(34, 197, 94, ${p.alpha})`
          : `rgba(239, 68, 68, ${p.alpha})`;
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
  }, [isPassing]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

// Animated scanning line component
function ScanLine({ isPassing }) {
  return (
    <motion.div
      className="absolute left-0 right-0 h-[1px] pointer-events-none"
      initial={{ top: 0, opacity: 0 }}
      animate={{
        top: ['0%', '100%'],
        opacity: [0, 0.8, 0.8, 0]
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'linear',
        repeatDelay: 1.5
      }}
      style={{
        background: isPassing
          ? 'linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.8), transparent)'
          : 'linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.8), transparent)',
        boxShadow: isPassing
          ? '0 0 15px rgba(34, 197, 94, 0.6), 0 0 30px rgba(34, 197, 94, 0.3)'
          : '0 0 15px rgba(239, 68, 68, 0.6), 0 0 30px rgba(239, 68, 68, 0.3)'
      }}
    />
  );
}

// Compact animated grade badge
function GradeBadge({ grade, gradeBg, gradeColor, isPassing }) {
  return (
    <motion.div
      className={`relative flex items-center justify-center w-10 h-10 rounded-lg border-2 ${gradeBg}`}
      animate={{
        boxShadow: isPassing
          ? ['0 0 0 0 rgba(34, 197, 94, 0)', '0 0 15px 2px rgba(34, 197, 94, 0.3)', '0 0 0 0 rgba(34, 197, 94, 0)']
          : ['0 0 0 0 rgba(239, 68, 68, 0)', '0 0 15px 2px rgba(239, 68, 68, 0.3)', '0 0 0 0 rgba(239, 68, 68, 0)']
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      <motion.span
        className={`font-mono text-lg font-bold ${gradeColor}`}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
      >
        {grade}
      </motion.span>
    </motion.div>
  );
}

// Compact test result badge
function TestBadge({ test, index }) {
  const isPass = test.result === 'pass';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      className={`flex items-center gap-1.5 px-2 py-1 rounded border text-[11px] font-mono ${
        isPass
          ? 'bg-green-500/10 border-green-500/20 text-green-400'
          : 'bg-red-500/10 border-red-500/20 text-red-400'
      }`}
    >
      {isPass ? (
        <CheckCircle className="w-3 h-3" />
      ) : (
        <XCircle className="w-3 h-3" />
      )}
      {test.name}
    </motion.div>
  );
}

// Compact finding item
function FindingItem({ finding, index }) {
  const isCritical = finding.type === 'critical';
  const isWarning = finding.type === 'warning';

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className="flex items-center gap-2 text-[11px]"
    >
      <motion.span
        className={`flex-shrink-0 ${
          isCritical ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-blue-400'
        }`}
        animate={isCritical ? { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] } : {}}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        {isCritical ? '●' : isWarning ? '▲' : '○'}
      </motion.span>
      <span className={`${
        isCritical ? 'text-red-300' : isWarning ? 'text-amber-300' : 'text-blue-300'
      }`}>
        {finding.text}
      </span>
    </motion.div>
  );
}

function ExampleCard({ scenarios, isPassing, delay }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef(null);

  const example = scenarios[currentIndex];

  // Cycle through scenarios
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % scenarios.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, [isInView, scenarios.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const passCount = example.tests.filter(t => t.result === 'pass').length;
  const failCount = example.tests.filter(t => t.result === 'fail').length;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`relative bg-[#1a1625] rounded-2xl overflow-hidden border-2 ${
        isPassing ? 'border-green-500/30' : 'border-red-500/30'
      }`}
      style={{
        boxShadow: isPassing
          ? '0 0 60px rgba(34, 197, 94, 0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
          : '0 0 60px rgba(239, 68, 68, 0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
      }}
    >
      {/* Background effects */}
      <CardBackground isPassing={isPassing} />
      {isInView && <ScanLine isPassing={isPassing} />}

      {/* Terminal header */}
      <div className="relative z-10 bg-[#241e33] px-3 py-2 flex items-center gap-2 border-b border-[#3d3455]">
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="flex-1 flex items-center justify-center gap-1.5">
          <Shield className={`w-3 h-3 ${isPassing ? 'text-green-400' : 'text-red-400'}`} />
          <span className="font-mono text-[10px] text-gray-400">flexdash</span>
        </div>
        <motion.div
          className={`w-1.5 h-1.5 rounded-full ${isPassing ? 'bg-green-500' : 'bg-red-500'}`}
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>

      {/* PR Info Bar */}
      <div className="relative z-10 bg-[#1e1a2e] px-3 py-1.5 border-b border-[#3d3455] flex items-center gap-2">
        <GitPullRequest className="w-3 h-3 text-purple-400" />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: isAnimating ? 0 : 1, y: isAnimating ? 5 : 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
            className="flex-1 truncate"
          >
            <span className="font-mono text-[10px] text-white">{example.pr}</span>
          </motion.div>
        </AnimatePresence>
        <motion.span
          className={`px-1.5 py-0.5 rounded text-[9px] font-mono ${
            isPassing ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}
          animate={!isPassing ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {isPassing ? 'passing' : 'failing'}
        </motion.span>
      </div>

      {/* Main content - compact */}
      <div className="relative z-10 p-4 space-y-3">
        {/* Status header with grade */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: delay + 0.2 }}
            >
              {isPassing ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400" />
              )}
            </motion.div>
            <div>
              <h3 className="font-mono text-xs font-medium text-white">
                Flexdash — <span className={example.statusColor}>{example.status}</span>
              </h3>
            </div>
          </div>
          <GradeBadge
            grade={example.grade}
            gradeBg={example.gradeBg}
            gradeColor={example.gradeColor}
            isPassing={isPassing}
          />
        </div>

        {/* Findings section */}
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-2">
            {example.findings.some(f => f.type === 'critical') ? 'Critical Findings' : 'Findings'}
          </h4>
          <AnimatePresence mode="wait">
            <motion.div
              key={`findings-${currentIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isAnimating ? 0 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-1.5"
            >
              {example.findings.map((finding, i) => (
                <FindingItem key={i} finding={finding} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tests section */}
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-2">
            Tests
          </h4>
          <AnimatePresence mode="wait">
            <motion.div
              key={`tests-${currentIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isAnimating ? 0 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 gap-1.5"
            >
              {example.tests.map((test, i) => (
                <TestBadge key={i} test={test} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Final status bar */}
        <motion.div
          className={`relative py-2 px-3 rounded-lg border overflow-hidden ${
            isPassing
              ? 'bg-green-500/10 border-green-500/30'
              : 'bg-red-500/10 border-red-500/30'
          }`}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4 }}
        >
          {/* Animated shimmer */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isPassing
                ? 'linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.1), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.1), transparent)'
            }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
          <div className="relative flex items-center justify-center">
            <motion.span
              className={`font-mono text-xs font-bold ${example.statusColor}`}
              animate={{
                textShadow: isPassing
                  ? ['0 0 0px rgba(34, 197, 94, 0)', '0 0 10px rgba(34, 197, 94, 0.4)', '0 0 0px rgba(34, 197, 94, 0)']
                  : ['0 0 0px rgba(239, 68, 68, 0)', '0 0 10px rgba(239, 68, 68, 0.4)', '0 0 0px rgba(239, 68, 68, 0)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {example.status.toUpperCase()}
            </motion.span>
          </div>
        </motion.div>

        {/* Scenario indicator dots */}
        <div className="flex justify-center gap-1.5">
          {scenarios.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => {
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentIndex(i);
                  setIsAnimating(false);
                }, 150);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? isPassing ? 'bg-green-500 w-4' : 'bg-red-500 w-4'
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ExampleOutput() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 bg-white/[0.02] backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto border border-white/10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-6">
            <Shield className="w-4 h-4 text-primary" />
            <span className="font-mono text-xs text-white/60 uppercase tracking-widest">Example Output</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-6">
            See what shows up on your PR
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Instantly understandable to devs, security, and leadership.
          </p>
        </motion.div>

        {/* Examples Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <ExampleCard
            scenarios={passingScenarios}
            isPassing={true}
            delay={0.1}
          />
          <ExampleCard
            scenarios={failingScenarios}
            isPassing={false}
            delay={0.2}
          />
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-sm text-muted mt-8"
        >
          Fix the manifest → check turns green. It's that simple.
        </motion.p>
      </div>
    </section>
  );
}

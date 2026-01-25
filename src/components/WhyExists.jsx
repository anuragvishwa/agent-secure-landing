import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Shield, Globe, DollarSign, FileCode, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const failureModes = [
  {
    icon: AlertTriangle,
    title: 'High-risk tools without gates',
    description: 'A PR adds refund, delete, or approve tools with no approval required',
    color: 'text-red-500',
    bgColor: 'bg-red-500',
    borderColor: 'border-red-500/50',
    shadowColor: 'rgba(239, 68, 68, 0.2)',
    pulseColor: 'rgba(239, 68, 68, 0.5)',
  },
  {
    icon: Globe,
    title: 'External domain access',
    description: 'Policies accidentally allow external domains — data exfiltration risk',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500',
    borderColor: 'border-amber-500/50',
    shadowColor: 'rgba(245, 158, 11, 0.2)',
    pulseColor: 'rgba(245, 158, 11, 0.5)',
  },
  {
    icon: DollarSign,
    title: 'Runaway costs',
    description: 'Budget caps removed or increased — agent loops drain your budget',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500',
    borderColor: 'border-orange-500/50',
    shadowColor: 'rgba(249, 115, 22, 0.2)',
    pulseColor: 'rgba(249, 115, 22, 0.5)',
  },
  {
    icon: FileCode,
    title: 'Prompt injection vectors',
    description: 'Hidden instructions or injection patterns slip into agent inputs',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500',
    borderColor: 'border-purple-500/50',
    shadowColor: 'rgba(139, 92, 246, 0.2)',
    pulseColor: 'rgba(139, 92, 246, 0.5)',
  },
];

const requirements = [
  { label: 'Deterministic', description: 'Not "LLM decides if it\'s safe"' },
  { label: 'Auditable', description: 'Clear trail of what changed and why' },
  { label: 'CI-native', description: 'Shows up in PRs like any other check' },
];

// Animated warning pulse for each card
function ThreatPulse({ color }) {
  return (
    <motion.div
      className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${color}`}
      animate={{
        scale: [1, 1.5, 1],
        opacity: [1, 0.5, 1],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

// "DETECTED" badge that appears during highlight cycle
function DetectedBadge({ isActive, color }) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -5 }}
          transition={{ duration: 0.3 }}
          className={`absolute top-2 right-2 px-2 py-0.5 bg-red-500/20 border border-red-500/50 rounded text-red-400 text-xs font-mono uppercase tracking-wider`}
        >
          Detected
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Scan line effect for highlighted cards
function ScanLine({ color }) {
  return (
    <motion.div
      className="absolute left-0 right-0 h-[2px]"
      style={{
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        boxShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
      }}
      initial={{ top: 0, opacity: 0 }}
      animate={{
        top: ['0%', '100%'],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 1.5,
        ease: 'linear',
        repeat: Infinity,
        repeatDelay: 1,
      }}
    />
  );
}

// Animated requirement circle with checkmark
function RequirementCircle({ index, isComplete, delay }) {
  return (
    <motion.div
      className="relative w-14 h-14 rounded-full flex items-center justify-center"
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: delay, type: 'spring', stiffness: 200 }}
      animate={isComplete ? {
        borderColor: 'rgba(34, 197, 94, 0.5)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
      } : {
        borderColor: 'rgba(139, 92, 246, 0.3)',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
      }}
      style={{
        border: '2px solid',
        borderColor: isComplete ? 'rgba(34, 197, 94, 0.5)' : 'rgba(139, 92, 246, 0.3)',
        backgroundColor: isComplete ? 'rgba(34, 197, 94, 0.1)' : 'rgba(139, 92, 246, 0.1)',
      }}
    >
      <AnimatePresence mode="wait">
        {isComplete ? (
          <motion.div
            key="check"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <Check className="w-6 h-6 text-green-500" />
          </motion.div>
        ) : (
          <motion.span
            key="number"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-mono text-lg font-bold text-secondary"
          >
            {index + 1}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Pulse ring effect when complete */}
      {isComplete && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-green-500"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
        />
      )}
    </motion.div>
  );
}

// Connecting line between requirements
function ConnectingLine({ isComplete, delay }) {
  return (
    <motion.div
      className="hidden sm:flex items-center flex-1 mx-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: delay }}
    >
      <motion.div
        className="h-[2px] w-full relative overflow-hidden rounded"
        style={{
          background: isComplete
            ? 'linear-gradient(90deg, rgba(34, 197, 94, 0.3), rgba(34, 197, 94, 0.5), rgba(34, 197, 94, 0.3))'
            : 'linear-gradient(90deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.3), rgba(139, 92, 246, 0.2))',
        }}
      >
        {/* Animated dash flowing through the line */}
        <motion.div
          className="absolute top-0 h-full w-8 rounded"
          style={{
            background: isComplete
              ? 'linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.8), transparent)'
              : 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.6), transparent)',
          }}
          animate={{ x: ['-100%', '500%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: delay }}
        />
      </motion.div>
    </motion.div>
  );
}

// Individual failure mode card
function FailureModeCard({ mode, index, isHighlighted, delay }) {
  const Icon = mode.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className={`relative bg-white/[0.02] border rounded-xl p-6 overflow-hidden transition-all duration-300 ${
        isHighlighted
          ? `${mode.borderColor} shadow-lg`
          : 'border-white/10 hover:border-white/20'
      }`}
      style={{
        boxShadow: isHighlighted ? `0 10px 40px ${mode.shadowColor}` : undefined,
      }}
    >
      {/* Scan line effect when highlighted */}
      {isHighlighted && <ScanLine color={mode.pulseColor} />}

      {/* Pulse indicator */}
      <ThreatPulse color={mode.bgColor} />

      {/* Detected badge */}
      <DetectedBadge isActive={isHighlighted} />

      <div className="flex items-start gap-4">
        {/* Icon with animation */}
        <motion.div
          className={`p-2 rounded-lg bg-white/5 ${mode.color}`}
          animate={isHighlighted ? {
            rotate: [0, -5, 5, -5, 5, 0],
            scale: [1, 1.1, 1],
          } : {}}
          transition={{ duration: 0.5 }}
        >
          <Icon className="w-5 h-5" />
        </motion.div>
        <div>
          <h3 className="font-medium text-white mb-1">{mode.title}</h3>
          <p className="text-sm text-white/60">{mode.description}</p>
        </div>
      </div>

      {/* Shimmer effect on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 hover:opacity-100 pointer-events-none"
        style={{
          background: `linear-gradient(45deg, transparent, ${mode.shadowColor}, transparent)`,
        }}
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
      />
    </motion.div>
  );
}

export function WhyExists() {
  const [activeCardIndex, setActiveCardIndex] = useState(-1);
  const [requirementsComplete, setRequirementsComplete] = useState([false, false, false]);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  // Intersection observer to detect when section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Cycle through highlighting each card
  useEffect(() => {
    if (!isInView) return;

    // Start the cycle after initial delay
    const startTimeout = setTimeout(() => {
      setActiveCardIndex(0);
    }, 1000);

    const interval = setInterval(() => {
      setActiveCardIndex(prev => (prev + 1) % failureModes.length);
    }, 3500);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, [isInView]);

  // Animate requirements completion
  useEffect(() => {
    if (!isInView) return;

    const timeouts = requirements.map((_, index) => {
      return setTimeout(() => {
        setRequirementsComplete(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, 2000 + index * 800);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 bg-white/[0.02] backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto border border-white/10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-6">
            <Shield className="w-4 h-4 text-primary" />
            <span className="font-mono text-xs text-white/60 uppercase tracking-widest">Why This Exists</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-6">
            Enterprises can't control their agents
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Teams aren't rejecting agents because models are bad.
            They're rejecting agents because <span className="text-white font-medium">they can't control them</span>.
          </p>
        </motion.div>

        {/* Failure Modes Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {failureModes.map((mode, index) => (
            <FailureModeCard
              key={mode.title}
              mode={mode}
              index={index}
              isHighlighted={activeCardIndex === index}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/[0.02] border border-white/10 rounded-xl p-8"
        >
          <h3 className="font-serif text-xl text-white mb-8 text-center">
            Teams need guardrails that are:
          </h3>

          {/* Desktop: horizontal layout with connecting lines */}
          <div className="hidden sm:flex items-center justify-center">
            {requirements.map((req, index) => (
              <div key={req.label} className="contents">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.2 }}
                  className="flex flex-col items-center text-center"
                >
                  <RequirementCircle
                    index={index}
                    isComplete={requirementsComplete[index]}
                    delay={index * 0.2}
                  />
                  <h4 className="font-medium text-white mt-4 mb-1">{req.label}</h4>
                  <p className="text-sm text-white/60 max-w-[180px]">{req.description}</p>
                </motion.div>

                {index < requirements.length - 1 && (
                  <ConnectingLine
                    isComplete={requirementsComplete[index] && requirementsComplete[index + 1]}
                    delay={0.3 + index * 0.2}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Mobile: vertical layout */}
          <div className="sm:hidden space-y-6">
            {requirements.map((req, index) => (
              <motion.div
                key={req.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <RequirementCircle
                  index={index}
                  isComplete={requirementsComplete[index]}
                  delay={index * 0.2}
                />
                <div>
                  <h4 className="font-medium text-white mb-0.5">{req.label}</h4>
                  <p className="text-sm text-white/60">{req.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

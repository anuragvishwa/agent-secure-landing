import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont();

// Animated particles orbiting
const OrbitingParticles = () => {
  const frame = useCurrentFrame();

  const particles = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const baseRadius = 280;
    const radiusVariance = Math.sin(i * 0.5) * 40;
    const radius = baseRadius + radiusVariance;
    const speed = 0.008 + (i % 3) * 0.002;
    const phase = i * 0.3;

    return {
      id: i,
      angle,
      radius,
      speed,
      phase,
      size: 4 + (i % 4) * 2,
      color: i % 3 === 0 ? "#22c55e" : i % 3 === 1 ? "#8b5cf6" : "#3b82f6",
    };
  });

  return (
    <>
      {particles.map((p) => {
        const currentAngle = p.angle + frame * p.speed;
        const x = Math.cos(currentAngle) * p.radius;
        const y = Math.sin(currentAngle) * p.radius * 0.6; // Elliptical orbit

        const opacity = interpolate(
          Math.sin(frame * 0.05 + p.phase),
          [-1, 1],
          [0.2, 0.6]
        );

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.color,
              opacity,
              transform: `translate(${x}px, ${y}px)`,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}50`,
            }}
          />
        );
      })}
    </>
  );
};

// Animated checkmark that draws itself
const AnimatedCheckmark = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const circleProgress = interpolate(frame, [20, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const checkProgress = interpolate(frame, [50, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const scale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  // Gentle floating
  const floatY = Math.sin(frame * 0.03) * 6;

  // Glow pulse
  const glowIntensity = interpolate(
    Math.sin(frame * 0.04),
    [-1, 1],
    [30, 50]
  );

  return (
    <div
      style={{
        transform: `scale(${scale}) translateY(${floatY}px)`,
        filter: `drop-shadow(0 0 ${glowIntensity}px rgba(34, 197, 94, 0.5))`,
      }}
    >
      <svg width="140" height="140" viewBox="0 0 24 24" fill="none">
        {/* Background circle */}
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="rgba(34, 197, 94, 0.15)"
          stroke="#22c55e"
          strokeWidth="1.5"
          strokeDasharray={63}
          strokeDashoffset={63 * (1 - circleProgress)}
          strokeLinecap="round"
        />
        {/* Checkmark */}
        <path
          d="M8 12l3 3 5-6"
          stroke="#22c55e"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={20}
          strokeDashoffset={20 * (1 - checkProgress)}
        />
      </svg>
    </div>
  );
};

// GitHub button with animation
const GitHubButton = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryDelay = 100;
  const entryProgress = interpolate(
    frame,
    [entryDelay, entryDelay + 40],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const slideY = interpolate(entryProgress, [0, 1], [30, 0]);

  // Subtle pulse
  const pulse = interpolate(
    Math.sin((frame - entryDelay) * 0.06),
    [-1, 1],
    [1, 1.03]
  );

  const glowIntensity = interpolate(
    Math.sin((frame - entryDelay) * 0.05),
    [-1, 1],
    [25, 45]
  );

  return (
    <div
      style={{
        opacity: entryProgress,
        transform: `translateY(${slideY}px) scale(${entryProgress < 1 ? 1 : pulse})`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "22px 48px",
          background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
          borderRadius: 14,
          fontSize: 24,
          fontWeight: 600,
          color: "white",
          boxShadow: `0 0 ${glowIntensity}px rgba(34, 197, 94, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)`,
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
        Install GitHub App
      </div>
    </div>
  );
};

// Feature badges
const FeatureBadges = () => {
  const frame = useCurrentFrame();

  const features = [
    { text: "Free tier available", delay: 140 },
    { text: "No credit card required", delay: 155 },
    { text: "SOC 2 compliant", delay: 170 },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 32,
        marginTop: 50,
      }}
    >
      {features.map((feature, i) => {
        const opacity = interpolate(
          frame,
          [feature.delay, feature.delay + 30],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        const slideY = interpolate(
          frame,
          [feature.delay, feature.delay + 30],
          [15, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }
        );

        return (
          <div
            key={feature.text}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#94a3b8",
              fontSize: 18,
              opacity,
              transform: `translateY(${slideY}px)`,
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#22c55e"
              strokeWidth="2.5"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
            {feature.text}
          </div>
        );
      })}
    </div>
  );
};

// Brand footer
const BrandFooter = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [180, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity,
      }}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#22c55e"
        strokeWidth="1.5"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" strokeWidth="2" />
      </svg>
      <span
        style={{
          fontSize: 24,
          fontWeight: 600,
          color: "white",
        }}
      >
        Agent Safety Check
      </span>
    </div>
  );
};

export const CTAScene = () => {
  const frame = useCurrentFrame();

  // Title animation
  const titleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleY = interpolate(frame, [30, 70], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle
  const subtitleOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #050505 0%, #050f0a 40%, #0a0f05 60%, #050505 100%)",
        fontFamily,
      }}
    >
      {/* Green grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial gradient */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(34, 197, 94, 0.12) 0%, transparent 50%)",
        }}
      />

      {/* Orbiting particles */}
      <OrbitingParticles />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Animated checkmark */}
        <AnimatedCheckmark />

        {/* Title */}
        <h1
          style={{
            fontSize: 80,
            fontWeight: 300,
            color: "white",
            margin: "40px 0 0 0",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            textAlign: "center",
            letterSpacing: "-0.02em",
          }}
        >
          Secure your{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #22c55e 0%, #4ade80 50%, #86efac 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 600,
            }}
          >
            AI agents
          </span>
          {" "}today
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 26,
            color: "#94a3b8",
            margin: "20px 0 50px 0",
            opacity: subtitleOpacity,
            textAlign: "center",
          }}
        >
          Start catching security issues in minutes, not months
        </p>

        {/* GitHub Button */}
        <GitHubButton />

        {/* Feature badges */}
        <FeatureBadges />

        {/* Brand footer */}
        <BrandFooter />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

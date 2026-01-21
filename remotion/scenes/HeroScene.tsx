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

// Smooth particle field with slower movement
const ParticleField = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: (i * 137.5) % 100,
    y: (i * 61.8) % 100,
    size: 2 + (i % 5),
    speed: 0.15 + (i % 4) * 0.08,
    phase: (i * 0.5) % (Math.PI * 2),
  }));

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {particles.map((p) => {
        const yOffset = Math.sin(frame * 0.02 * p.speed + p.phase) * 30;
        const xOffset = Math.cos(frame * 0.015 * p.speed + p.phase) * 20;
        const opacity = interpolate(
          Math.sin(frame * 0.03 + p.id * 0.5),
          [-1, 1],
          [0.05, 0.25]
        );
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.id % 4 === 0 ? "#22c55e" : p.id % 4 === 1 ? "#8b5cf6" : "#3b82f6",
              opacity,
              transform: `translate(${xOffset}px, ${yOffset}px)`,
              filter: `blur(${p.size > 4 ? 1 : 0}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Animated shield with glow effect
const AnimatedShield = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slower, smoother entrance
  const scale = spring({
    frame,
    fps,
    config: { damping: 100, stiffness: 80 },
    durationInFrames: 60,
  });

  // Gentle floating
  const floatY = Math.sin(frame * 0.03) * 8;

  // Pulsing glow
  const glowIntensity = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [20, 40]
  );

  const glowOpacity = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.4, 0.7]
  );

  // Checkmark draw animation
  const checkProgress = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        transform: `scale(${scale}) translateY(${floatY}px)`,
        filter: `drop-shadow(0 0 ${glowIntensity}px rgba(34, 197, 94, ${glowOpacity}))`,
      }}
    >
      <svg
        width="180"
        height="180"
        viewBox="0 0 24 24"
        fill="none"
      >
        {/* Shield background with gradient */}
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(34, 197, 94, 0.2)" />
            <stop offset="100%" stopColor="rgba(34, 197, 94, 0.05)" />
          </linearGradient>
        </defs>
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          fill="url(#shieldGrad)"
          stroke="#22c55e"
          strokeWidth="1.5"
        />
        {/* Animated checkmark */}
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

// Typewriter text component
const TypewriterText = ({
  text,
  startFrame,
  charFrames = 2,
  style,
}: {
  text: string;
  startFrame: number;
  charFrames?: number;
  style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - startFrame);
  const typedChars = Math.min(text.length, Math.floor(adjustedFrame / charFrames));
  const typedText = text.slice(0, typedChars);
  const showCursor = frame >= startFrame && typedChars < text.length;

  // Cursor blink
  const cursorOpacity = interpolate(
    (frame % 20),
    [0, 10, 20],
    [1, 0, 1]
  );

  return (
    <span style={style}>
      {typedText}
      {showCursor && (
        <span
          style={{
            opacity: cursorOpacity,
            marginLeft: 2,
            color: "#22c55e",
          }}
        >
          |
        </span>
      )}
    </span>
  );
};

// Feature pill with staggered animation
const FeaturePill = ({
  text,
  delay,
  index,
}: {
  text: string;
  delay: number;
  index: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const hoverEffect = interpolate(
    Math.sin(frame * 0.04 + index),
    [-1, 1],
    [0, 4]
  );

  return (
    <div
      style={{
        padding: "14px 28px",
        backgroundColor: "rgba(34, 197, 94, 0.08)",
        border: "1px solid rgba(34, 197, 94, 0.25)",
        borderRadius: 9999,
        color: "#22c55e",
        fontSize: 18,
        fontWeight: 500,
        fontFamily: "monospace",
        opacity: entryProgress,
        transform: `scale(${entryProgress}) translateY(${(1 - entryProgress) * 20 + hoverEffect}px)`,
      }}
    >
      {text}
    </div>
  );
};

export const HeroScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slower, more elegant title animation
  const titleOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleY = interpolate(frame, [20, 60], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle with delayed fade
  const subtitleOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleY = interpolate(frame, [70, 110], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Second subtitle line
  const subtitle2Opacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pills = ["GitHub Check", "Risk Grade A-F", "Block Merges", "CI Native"];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #050505 0%, #0a0f0a 30%, #0f0a15 70%, #050505 100%)",
        fontFamily,
      }}
    >
      {/* Subtle grid pattern */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Particle Background */}
      <ParticleField />

      {/* Radial gradient overlay */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(34, 197, 94, 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Content */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 100px",
        }}
      >
        {/* Shield Icon */}
        <div style={{ marginBottom: 50 }}>
          <AnimatedShield />
        </div>

        {/* Main Title */}
        <h1
          style={{
            fontSize: 110,
            fontWeight: 300,
            color: "white",
            margin: 0,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            letterSpacing: "-0.03em",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          Crash tests for{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #22c55e 0%, #4ade80 50%, #86efac 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 600,
            }}
          >
            agents
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 32,
            color: "#94a3b8",
            margin: "32px 0 0 0",
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            fontWeight: 400,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          Detect unsafe tool permissions. Catch policy regressions.
        </p>

        {/* Second line */}
        <p
          style={{
            fontSize: 28,
            color: "#64748b",
            margin: "16px 0 0 0",
            opacity: subtitle2Opacity,
            textAlign: "center",
          }}
        >
          Block dangerous merges before they ship.
        </p>

        {/* Feature Pills */}
        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 60,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {pills.map((pill, i) => (
            <FeaturePill
              key={pill}
              text={pill}
              delay={140 + i * 12}
              index={i}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

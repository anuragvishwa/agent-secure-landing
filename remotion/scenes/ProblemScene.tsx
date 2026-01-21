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

type FailureMode = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bgColor: string;
};

// Custom icons as SVG components
const WarningIcon = ({ color }: { color: string }) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const GlobeIcon = ({ color }: { color: string }) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const DollarIcon = ({ color }: { color: string }) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const CodeIcon = ({ color }: { color: string }) => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const failureModes: FailureMode[] = [
  {
    icon: <WarningIcon color="#ef4444" />,
    title: "High-risk tools without gates",
    description: "execute_code, file_write added with no approval required",
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.08)",
  },
  {
    icon: <GlobeIcon color="#f59e0b" />,
    title: "External domain access",
    description: "Agent can reach external-api.io — data exfiltration risk",
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.08)",
  },
  {
    icon: <DollarIcon color="#f97316" />,
    title: "Runaway costs",
    description: "Budget cap removed, no spending limit enforced",
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.08)",
  },
  {
    icon: <CodeIcon color="#8b5cf6" />,
    title: "Prompt injection vectors",
    description: "User input flows directly to system prompt",
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.08)",
  },
];

const FailureCard = ({
  mode,
  index,
  isHighlighted,
}: {
  mode: FailureMode;
  index: number;
  isHighlighted: boolean;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered entrance - much slower
  const entryDelay = 60 + index * 25;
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

  const slideX = interpolate(entryProgress, [0, 1], [60, 0]);

  // Highlight animation
  const highlightScale = isHighlighted ? 1.03 : 1;
  const highlightBorder = isHighlighted ? 1 : 0.3;

  // Subtle scan line when highlighted
  const scanY = interpolate(frame % 90, [0, 90], [0, 100]);

  // Icon shake when highlighted
  const iconShake = isHighlighted
    ? Math.sin(frame * 0.3) * 3
    : 0;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "28px 32px",
        backgroundColor: mode.bgColor,
        border: `2px solid`,
        borderColor: `rgba(${mode.color === "#ef4444" ? "239,68,68" : mode.color === "#f59e0b" ? "245,158,11" : mode.color === "#f97316" ? "249,115,22" : "139,92,246"}, ${highlightBorder})`,
        borderRadius: 16,
        opacity: entryProgress,
        transform: `translateX(${slideX}px) scale(${highlightScale})`,
        transition: "transform 0.3s ease, border-color 0.3s ease",
        position: "relative",
        overflow: "hidden",
        minWidth: 480,
      }}
    >
      {/* Scan line effect */}
      {isHighlighted && (
        <div
          style={{
            position: "absolute",
            top: `${scanY}%`,
            left: 0,
            right: 0,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${mode.color}40, transparent)`,
          }}
        />
      )}

      {/* Icon container */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 12,
          backgroundColor: `${mode.color}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transform: `translateX(${iconShake}px)`,
        }}
      >
        {mode.icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <h3
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: "white",
            margin: 0,
            marginBottom: 8,
          }}
        >
          {mode.title}
        </h3>
        <p
          style={{
            fontSize: 15,
            color: "#94a3b8",
            margin: 0,
            fontFamily: "monospace",
            lineHeight: 1.4,
          }}
        >
          {mode.description}
        </p>
      </div>

      {/* Status badge when highlighted */}
      {isHighlighted && (
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            padding: "6px 14px",
            backgroundColor: mode.color,
            borderRadius: 9999,
            fontSize: 11,
            fontWeight: 700,
            color: "white",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
          }}
        >
          DETECTED
        </div>
      )}
    </div>
  );
};

export const ProblemScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation - slow and elegant
  const titleOpacity = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleY = interpolate(frame, [10, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Cycle through highlights more slowly (every 60 frames = 2 seconds)
  const highlightIndex = Math.floor((frame - 100) / 60) % 4;
  const showHighlight = frame >= 100;

  // Bottom message
  const bottomOpacity = interpolate(frame, [200, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #050505 0%, #150a0a 30%, #0a0515 70%, #050505 100%)",
        fontFamily,
      }}
    >
      {/* Subtle red-tinted grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(239, 68, 68, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(239, 68, 68, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Danger gradient overlay */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 70% 30%, rgba(239, 68, 68, 0.06) 0%, transparent 50%)",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
        }}
      >
        {/* Section Header */}
        <div
          style={{
            marginBottom: 60,
            textAlign: "center",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: 14,
              color: "#ef4444",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontFamily: "monospace",
              marginBottom: 20,
              padding: "8px 20px",
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              borderRadius: 9999,
              border: "1px solid rgba(239, 68, 68, 0.2)",
            }}
          >
            The Problem
          </span>
          <h2
            style={{
              fontSize: 64,
              fontWeight: 300,
              color: "white",
              margin: "24px 0 0 0",
              letterSpacing: "-0.02em",
            }}
          >
            What can go{" "}
            <span style={{ color: "#ef4444", fontWeight: 600 }}>wrong</span>
          </h2>
        </div>

        {/* Failure Cards - 2x2 Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 24,
            maxWidth: 1100,
          }}
        >
          {failureModes.map((mode, i) => (
            <FailureCard
              key={i}
              mode={mode}
              index={i}
              isHighlighted={showHighlight && highlightIndex === i}
            />
          ))}
        </div>

        {/* Bottom message */}
        <p
          style={{
            fontSize: 22,
            color: "#64748b",
            marginTop: 60,
            textAlign: "center",
            opacity: bottomOpacity,
            maxWidth: 700,
            lineHeight: 1.6,
          }}
        >
          Teams aren't rejecting agents because the models are bad —
          <br />
          <span style={{ color: "#ef4444", fontWeight: 500 }}>
            they can't control them.
          </span>
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

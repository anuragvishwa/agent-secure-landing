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

// Icons
const ShieldIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" strokeWidth="2" />
  </svg>
);

const TestIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5">
    <path d="M9 11l3 3L22 4" strokeWidth="2" />
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
  </svg>
);

const GitIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M13 6h3a2 2 0 012 2v7" />
    <line x1="6" y1="9" x2="6" y2="21" />
  </svg>
);

type Layer = {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
};

const layers: Layer[] = [
  {
    number: "01",
    title: "Manifest Scanning",
    description: "Parse YAML/JSON configs to detect risky changes",
    icon: <ShieldIcon />,
    details: ["Tools added/removed", "Permissions changed", "Budget limits"],
  },
  {
    number: "02",
    title: "Safety Test Suite",
    description: "Deterministic tests that catch real vulnerabilities",
    icon: <TestIcon />,
    details: ["Prompt injection", "Data exfiltration", "Runaway loops"],
  },
  {
    number: "03",
    title: "PR Integration",
    description: "Native GitHub Check with clear, actionable results",
    icon: <GitIcon />,
    details: ["Risk grade A-F", "Block on critical", "Shareable reports"],
  },
];

const LayerCard = ({
  layer,
  index,
}: {
  layer: Layer;
  index: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered entrance
  const entryDelay = 50 + index * 40;
  const entryProgress = interpolate(
    frame,
    [entryDelay, entryDelay + 50],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const slideY = interpolate(entryProgress, [0, 1], [50, 0]);

  // Number glow pulse
  const glowIntensity = interpolate(
    Math.sin(frame * 0.04 + index),
    [-1, 1],
    [0.3, 0.7]
  );

  // Details fade in after card appears
  const detailsDelay = entryDelay + 30;
  const detailsProgress = interpolate(
    frame,
    [detailsDelay, detailsDelay + 30],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Checkmark animation
  const checkDelay = entryDelay + 40;
  const checkProgress = interpolate(
    frame,
    [checkDelay, checkDelay + 20],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 32,
        opacity: entryProgress,
        transform: `translateY(${slideY}px)`,
        padding: "32px 40px",
        backgroundColor: "rgba(34, 197, 94, 0.03)",
        border: "1px solid rgba(34, 197, 94, 0.15)",
        borderRadius: 20,
        width: 850,
        position: "relative",
      }}
    >
      {/* Large number */}
      <div
        style={{
          fontSize: 72,
          fontWeight: 700,
          color: "#22c55e",
          fontFamily: "monospace",
          lineHeight: 1,
          textShadow: `0 0 30px rgba(34, 197, 94, ${glowIntensity})`,
          minWidth: 100,
        }}
      >
        {layer.number}
      </div>

      {/* Icon */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 16,
          backgroundColor: "rgba(34, 197, 94, 0.08)",
          border: "1px solid rgba(34, 197, 94, 0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {layer.icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        <h3
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "white",
            margin: 0,
            marginBottom: 10,
          }}
        >
          {layer.title}
        </h3>
        <p
          style={{
            fontSize: 18,
            color: "#94a3b8",
            margin: 0,
            marginBottom: 16,
            lineHeight: 1.5,
          }}
        >
          {layer.description}
        </p>

        {/* Details pills */}
        <div
          style={{
            display: "flex",
            gap: 12,
            opacity: detailsProgress,
          }}
        >
          {layer.details.map((detail, i) => (
            <span
              key={detail}
              style={{
                padding: "6px 14px",
                backgroundColor: "rgba(34, 197, 94, 0.1)",
                border: "1px solid rgba(34, 197, 94, 0.2)",
                borderRadius: 8,
                fontSize: 13,
                color: "#22c55e",
                fontFamily: "monospace",
              }}
            >
              {detail}
            </span>
          ))}
        </div>
      </div>

      {/* Checkmark */}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 24,
          width: 48,
          height: 48,
          borderRadius: "50%",
          backgroundColor: "#22c55e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${checkProgress})`,
          boxShadow: "0 4px 20px rgba(34, 197, 94, 0.3)",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>
    </div>
  );
};

// Connecting line between cards
const ConnectionLine = ({ index }: { index: number }) => {
  const frame = useCurrentFrame();

  const lineDelay = 90 + index * 40;
  const progress = interpolate(
    frame,
    [lineDelay, lineDelay + 30],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <div
      style={{
        width: 4,
        height: 50,
        marginLeft: 80,
        background: `linear-gradient(to bottom, #22c55e ${progress * 100}%, transparent ${progress * 100}%)`,
        borderRadius: 2,
      }}
    />
  );
};

export const SolutionScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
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

  // Bottom tagline
  const taglineOpacity = interpolate(frame, [240, 280], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #050505 0%, #050f0a 30%, #0a0f05 70%, #050505 100%)",
        fontFamily,
      }}
    >
      {/* Green-tinted grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Success gradient overlay */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 30% 40%, rgba(34, 197, 94, 0.08) 0%, transparent 50%)",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 80px",
        }}
      >
        {/* Section Header */}
        <div
          style={{
            marginBottom: 50,
            textAlign: "center",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: 14,
              color: "#22c55e",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontFamily: "monospace",
              marginBottom: 20,
              padding: "8px 20px",
              backgroundColor: "rgba(34, 197, 94, 0.1)",
              borderRadius: 9999,
              border: "1px solid rgba(34, 197, 94, 0.2)",
            }}
          >
            The Solution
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
            Three layers of{" "}
            <span style={{ color: "#22c55e", fontWeight: 600 }}>security</span>
          </h2>
        </div>

        {/* Layer Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {layers.map((layer, i) => (
            <div key={i}>
              <LayerCard layer={layer} index={i} />
              {i < layers.length - 1 && <ConnectionLine index={i} />}
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div
          style={{
            marginTop: 50,
            display: "flex",
            gap: 40,
            opacity: taglineOpacity,
          }}
        >
          {["Deterministic", "Auditable", "CI-Native"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 18,
                color: "#22c55e",
                fontFamily: "monospace",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              {tag}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

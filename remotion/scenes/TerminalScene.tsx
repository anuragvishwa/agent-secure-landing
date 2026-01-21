import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: monoFont } = loadFont();
const { fontFamily: sansFont } = loadInter();

// Terminal lines with timing info
type TerminalLine = {
  type: "comment" | "command" | "info" | "success" | "warning" | "error" | "blank" | "grade" | "result";
  text: string;
  delay: number; // frames delay from scene start
};

const terminalLines: TerminalLine[] = [
  { type: "comment", text: "# Agent Safety Check v1.2.0", delay: 30 },
  { type: "command", text: "$ agent-safety-check run --pr 847", delay: 60 },
  { type: "blank", text: "", delay: 100 },
  { type: "info", text: "→ Scanning agent manifest...", delay: 110 },
  { type: "info", text: "→ Running safety test suite...", delay: 150 },
  { type: "info", text: "→ Generating risk assessment...", delay: 190 },
  { type: "blank", text: "", delay: 230 },
  { type: "success", text: "✓ Manifest scan complete (2 changes detected)", delay: 250 },
  { type: "success", text: "✓ 12/12 safety tests passed", delay: 290 },
  { type: "warning", text: "! 1 finding requires attention", delay: 330 },
  { type: "blank", text: "", delay: 360 },
  { type: "result", text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", delay: 380 },
  { type: "grade", text: "  Risk Grade: B  │  PR Check: PASSED", delay: 400 },
  { type: "result", text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", delay: 420 },
];

// Typewriter effect for terminal lines
const TypewriterLine = ({
  line,
  charDelay = 2,
}: {
  line: TerminalLine;
  charDelay?: number;
}) => {
  const frame = useCurrentFrame();

  if (frame < line.delay) return null;

  const localFrame = frame - line.delay;
  const typedChars = Math.min(line.text.length, Math.floor(localFrame / charDelay));
  const displayText = line.text.slice(0, typedChars);
  const isTyping = typedChars < line.text.length;

  // Cursor blink
  const cursorOpacity = interpolate(
    (frame % 24),
    [0, 12, 24],
    [1, 0, 1]
  );

  const getColor = () => {
    switch (line.type) {
      case "comment": return "#6b7280";
      case "command": return "#22c55e";
      case "info": return "#94a3b8";
      case "success": return "#4ade80";
      case "warning": return "#fbbf24";
      case "error": return "#f87171";
      case "grade": return "#22c55e";
      case "result": return "#475569";
      default: return "#e2e8f0";
    }
  };

  const getWeight = () => {
    if (line.type === "grade") return 700;
    if (line.type === "command") return 500;
    return 400;
  };

  const getSize = () => {
    if (line.type === "grade") return 24;
    return 18;
  };

  // Entry fade
  const entryOpacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: monoFont,
        fontSize: getSize(),
        color: getColor(),
        fontWeight: getWeight(),
        marginBottom: line.type === "blank" ? 12 : 6,
        opacity: entryOpacity,
        display: "flex",
        alignItems: "center",
        minHeight: line.type === "blank" ? 12 : 28,
        letterSpacing: line.type === "grade" ? "0.05em" : 0,
      }}
    >
      {displayText}
      {isTyping && (
        <span
          style={{
            width: 10,
            height: 20,
            backgroundColor: getColor(),
            marginLeft: 2,
            opacity: cursorOpacity,
          }}
        />
      )}
    </div>
  );
};

// Risk Grade Badge
const RiskGradeBadge = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showBadge = frame >= 380;
  if (!showBadge) return null;

  const localFrame = frame - 380;

  const scale = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Gentle pulse
  const pulse = interpolate(
    Math.sin(localFrame * 0.05),
    [-1, 1],
    [0.97, 1.03]
  );

  const glowIntensity = interpolate(
    Math.sin(localFrame * 0.04),
    [-1, 1],
    [30, 50]
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        right: 80,
        transform: `scale(${scale * pulse})`,
      }}
    >
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 24,
          background: "linear-gradient(145deg, #22c55e 0%, #16a34a 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 ${glowIntensity}px rgba(34, 197, 94, 0.5), 0 20px 40px rgba(0,0,0,0.3)`,
        }}
      >
        <span
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.8)",
            fontFamily: monoFont,
            fontWeight: 600,
            letterSpacing: "0.1em",
            marginBottom: 4,
          }}
        >
          RISK GRADE
        </span>
        <span
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "white",
            lineHeight: 1,
            fontFamily: sansFont,
          }}
        >
          B
        </span>
        <span
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.7)",
            fontFamily: monoFont,
            marginTop: 8,
          }}
        >
          LOW RISK
        </span>
      </div>
    </div>
  );
};

// PR Info Header
const PRHeader = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = interpolate(frame, [20, 60], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Status badge animation
  const showStatus = frame >= 400;
  const statusScale = showStatus
    ? spring({
        frame: frame - 400,
        fps: 30,
        config: { damping: 12 },
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 80,
        opacity,
        transform: `translateY(${slideY}px)`,
      }}
    >
      <div
        style={{
          padding: "20px 28px",
          backgroundColor: "rgba(34, 197, 94, 0.08)",
          border: "1px solid rgba(34, 197, 94, 0.2)",
          borderRadius: 16,
          fontFamily: monoFont,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* GitHub PR icon */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2"
          >
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <path d="M13 6h3a2 2 0 012 2v7" />
            <line x1="6" y1="9" x2="6" y2="21" />
          </svg>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ color: "white", fontSize: 18, fontWeight: 600 }}>
                PR #847
              </span>
              <span
                style={{
                  padding: "5px 14px",
                  backgroundColor: "#22c55e",
                  borderRadius: 9999,
                  fontSize: 12,
                  color: "white",
                  fontWeight: 600,
                  transform: `scale(${statusScale})`,
                  display: "inline-block",
                }}
              >
                PASSING
              </span>
            </div>
            <p style={{ color: "#94a3b8", fontSize: 14, margin: "8px 0 0 0" }}>
              feat: Add code execution tool to assistant agent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TerminalScene = () => {
  const frame = useCurrentFrame();

  // Terminal window entry animation
  const terminalOpacity = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const terminalY = interpolate(frame, [10, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #0f0a18 0%, #1a1625 50%, #0f0a18 100%)",
      }}
    >
      {/* Grid pattern */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />

      {/* PR Header */}
      <PRHeader />

      {/* Risk Grade Badge */}
      <RiskGradeBadge />

      {/* Terminal Window */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 100,
        }}
      >
        <div
          style={{
            width: 950,
            backgroundColor: "rgba(10, 10, 15, 0.95)",
            borderRadius: 20,
            border: "1px solid rgba(34, 197, 94, 0.15)",
            overflow: "hidden",
            boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(34, 197, 94, 0.3)",
            opacity: terminalOpacity,
            transform: `translateY(${terminalY}px)`,
          }}
        >
          {/* Terminal Header */}
          <div
            style={{
              padding: "14px 20px",
              backgroundColor: "rgba(34, 197, 94, 0.06)",
              borderBottom: "1px solid rgba(34, 197, 94, 0.1)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: "#ef4444",
                }}
              />
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: "#f59e0b",
                }}
              />
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: "#22c55e",
                }}
              />
            </div>
            <span
              style={{
                marginLeft: 16,
                color: "#64748b",
                fontSize: 14,
                fontFamily: monoFont,
              }}
            >
              agent-safety-check — zsh — 80×24
            </span>
          </div>

          {/* Terminal Content */}
          <div style={{ padding: "28px 36px", minHeight: 380 }}>
            {terminalLines.map((line, i) => (
              <TypewriterLine key={i} line={line} charDelay={2} />
            ))}
          </div>
        </div>
      </AbsoluteFill>

      {/* Bottom caption */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [430, 460], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            color: "#64748b",
            fontSize: 18,
            fontFamily: monoFont,
          }}
        >
          Runs on every PR • Results in seconds
        </span>
      </div>
    </AbsoluteFill>
  );
};

import { Player } from "@remotion/player";
import { AgentSafetyVideo } from "../../remotion/AgentSafetyVideo";
import { useState } from "react";
import { Play, Pause, Maximize2, Volume2, VolumeX } from "lucide-react";

export const VideoPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);

  return (
    <div
      className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-border/50"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 rounded-2xl blur-xl opacity-50" />

      <div className="relative bg-[#0a0a0a] rounded-2xl overflow-hidden">
        <Player
          component={AgentSafetyVideo}
          durationInFrames={540}
          fps={30}
          compositionWidth={1920}
          compositionHeight={1080}
          style={{
            width: "100%",
            aspectRatio: "16/9",
          }}
          controls={false}
          autoPlay={false}
          loop
          clickToPlay
          doubleClickToFullscreen
          spaceKeyToPlayOrPause
        />

        {/* Play button overlay (shown when not playing) */}
        {!isPlaying && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer transition-opacity hover:bg-black/20"
            onClick={() => setIsPlaying(true)}
          >
            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
            </div>
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-muted text-sm font-mono">
        18-second product overview
      </div>
    </div>
  );
};

// Simpler inline video preview component for use in Hero
export const VideoPreview = ({ onClick }) => {
  return (
    <div
      className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
      {/* Animated border */}
      <div className="absolute -inset-[2px] bg-gradient-to-r from-primary via-purple-500 to-primary rounded-2xl opacity-50 group-hover:opacity-80 transition-opacity animate-pulse" />

      {/* Preview content */}
      <div className="relative bg-[#1a1625] rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Shield icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
          <svg
            width="200"
            height="200"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#22c55e"
            strokeWidth="1"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>

        {/* Play button */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/30 transition-all duration-300 shadow-lg shadow-primary/20">
            <Play
              className="w-10 h-10 text-primary ml-1"
              fill="currentColor"
            />
          </div>
          <span className="text-white/80 font-medium text-lg">
            Watch the 18-second overview
          </span>
        </div>

        {/* Floating elements for visual interest */}
        <div className="absolute top-8 left-8 text-primary/40 animate-float">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <div className="absolute bottom-8 right-8 text-purple-500/40 animate-float-delayed">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <div className="absolute top-8 right-12 text-primary/30 animate-float">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

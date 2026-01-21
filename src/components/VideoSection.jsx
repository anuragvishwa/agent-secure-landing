import { useState, useEffect, lazy, Suspense } from "react";
import { Play, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Lazy load the Player to avoid SSR issues
const RemotionPlayer = lazy(() =>
  import("@remotion/player").then((mod) => ({ default: mod.Player }))
);

// Lazy load the video composition
const AgentSafetyVideoModule = lazy(() =>
  import("../../remotion/AgentSafetyVideo").then((mod) => ({
    default: mod.AgentSafetyVideo,
  }))
);

// Video Preview Card
function VideoPreviewCard({ onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-[2px] bg-gradient-to-r from-primary via-purple-500 to-primary rounded-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-500" />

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

        {/* Large Shield Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.08]">
          <svg
            width="300"
            height="300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#22c55e"
            strokeWidth="0.5"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" strokeWidth="0.7" />
          </svg>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-12 left-12 text-primary/30 animate-float">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <div className="absolute bottom-12 right-12 text-purple-500/30 animate-float-delayed">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <div className="absolute top-12 right-16 text-primary/20 animate-float">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <div className="absolute bottom-16 left-16 text-purple-500/20 animate-float-delayed">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <path d="M13 6h3a2 2 0 012 2v7" />
            <line x1="6" y1="9" x2="6" y2="21" />
          </svg>
        </div>

        {/* Play button */}
        <div className="relative z-10 flex flex-col items-center gap-6">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-28 h-28 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center shadow-2xl shadow-primary/30"
          >
            <Play className="w-12 h-12 text-primary ml-1" fill="currentColor" />
          </motion.div>
          <div className="text-center">
            <p className="text-white/90 font-medium text-xl mb-1">
              Watch the Product Overview
            </p>
            <p className="text-white/50 text-sm font-mono">
              18 seconds • No sound required
            </p>
          </div>
        </div>

        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-scan-line" />
        </div>
      </div>
    </motion.div>
  );
}

// Full Video Modal
function VideoModal({ isOpen, onClose }) {
  const [VideoComponent, setVideoComponent] = useState(null);

  useEffect(() => {
    if (isOpen) {
      // Dynamically import the video component
      import("../../remotion/AgentSafetyVideo").then((mod) => {
        setVideoComponent(() => mod.AgentSafetyVideo);
      });
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors z-50"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Video container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative w-full max-w-6xl rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glow effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-primary/30 via-purple-500/30 to-primary/30 rounded-3xl blur-2xl opacity-50" />

            <div className="relative bg-[#0a0a0a] rounded-2xl overflow-hidden">
              <Suspense
                fallback={
                  <div className="aspect-video bg-[#0a0a0a] flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                  </div>
                }
              >
                {VideoComponent && (
                  <RemotionPlayer
                    component={VideoComponent}
                    durationInFrames={540}
                    fps={30}
                    compositionWidth={1920}
                    compositionHeight={1080}
                    style={{
                      width: "100%",
                      aspectRatio: "16/9",
                    }}
                    controls
                    autoPlay
                    loop
                  />
                )}
              </Suspense>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function VideoSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="video-demo" className="relative py-24 px-6 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 font-mono text-xs text-primary mb-4">
            PRODUCT OVERVIEW
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
            See it in action
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Watch how Agent Safety Check protects your AI agents in under 20
            seconds
          </p>
        </motion.div>

        {/* Video Preview */}
        <VideoPreviewCard onClick={() => setIsModalOpen(true)} />

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center text-muted text-sm font-mono mt-6"
        >
          Click to play • Built with Remotion
        </motion.p>
      </div>

      {/* Video Modal */}
      <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}

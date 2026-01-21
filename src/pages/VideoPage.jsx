import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { GlobalParticleBackground } from '../components/GlobalParticleBackground';
import { lazy, Suspense, useState, useEffect } from 'react';

// Lazy load Remotion Player
const Player = lazy(() => import('@remotion/player').then(mod => ({ default: mod.Player })));

// Video component loader
const VideoLoader = () => {
  const [VideoComponent, setVideoComponent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    import('../../remotion/AgentSafetyVideo').then((mod) => {
      setVideoComponent(() => mod.AgentSafetyVideo);
      setIsLoading(false);
    });
  }, []);

  if (isLoading || !VideoComponent) {
    return (
      <div className="aspect-video bg-[#0a0a0a] rounded-2xl flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted font-mono text-sm">Loading video...</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={
      <div className="aspect-video bg-[#0a0a0a] rounded-2xl flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    }>
      <Player
        component={VideoComponent}
        durationInFrames={1410}
        fps={30}
        compositionWidth={1920}
        compositionHeight={1080}
        style={{
          width: '100%',
          aspectRatio: '16/9',
          borderRadius: '16px',
        }}
        controls
        autoPlay={false}
        loop
        clickToPlay
        doubleClickToFullscreen
        spaceKeyToPlayOrPause
      />
    </Suspense>
  );
};

export function VideoPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <GlobalParticleBackground />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.02) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-white/70 hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="font-mono text-sm">Back to Home</span>
            </Link>
            <Link to="/" className="flex items-center gap-2 text-white">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-mono text-sm font-medium">Agent Safety Check</span>
            </Link>
          </div>
        </header>

        {/* Main content */}
        <main className="pt-24 pb-16 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Title */}
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 font-mono text-xs text-primary mb-6">
                PRODUCT OVERVIEW
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-4 tracking-tight">
                See it in <span className="text-primary font-semibold">action</span>
              </h1>
              <p className="text-lg text-white/60 max-w-2xl mx-auto">
                Watch how Agent Safety Check protects your AI agents with deterministic security checks on every PR.
              </p>
            </div>

            {/* Video Player */}
            <div className="relative mb-12">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 rounded-3xl blur-2xl opacity-30" />

              {/* Video container */}
              <div className="relative bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <VideoLoader />
              </div>

              {/* Video info */}
              <div className="flex justify-center gap-8 mt-6 text-white/40 text-sm font-mono">
                <span>47 seconds</span>
                <span>•</span>
                <span>1080p</span>
                <span>•</span>
                <span>No sound required</span>
              </div>
            </div>

            {/* Key features summary */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="font-medium text-white mb-2">Manifest Scanning</h3>
                <p className="text-sm text-white/50">Parse configs to detect risky tool and permission changes</p>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                  </svg>
                </div>
                <h3 className="font-medium text-white mb-2">Safety Test Suite</h3>
                <p className="text-sm text-white/50">Deterministic tests for injection, exfiltration, and more</p>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="18" cy="18" r="3" />
                    <circle cx="6" cy="6" r="3" />
                    <path d="M13 6h3a2 2 0 012 2v7" />
                    <line x1="6" y1="9" x2="6" y2="21" />
                  </svg>
                </div>
                <h3 className="font-medium text-white mb-2">PR Integration</h3>
                <p className="text-sm text-white/50">Native GitHub Check with risk grades and actionable findings</p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-white/50 mb-6">Ready to secure your AI agents?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-black px-8 py-3.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  Install GitHub App
                </a>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center bg-white/5 border border-white/10 text-white px-8 py-3.5 rounded-xl font-medium hover:bg-white/10 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

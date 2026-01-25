import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyExists } from './components/WhyExists';
import { Features } from './components/Features';
import { ExampleOutput } from './components/ExampleOutput';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { GlobalParticleBackground } from './components/GlobalParticleBackground';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0">
        <GlobalParticleBackground />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]" />
        {/* Grid pattern */}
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

      {/* All content above particles */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <WhyExists />
          <Features />
          <ExampleOutput />
          <HowItWorks />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;

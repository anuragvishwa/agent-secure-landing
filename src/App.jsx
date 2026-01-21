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
    <div className="min-h-screen bg-background relative">
      {/* Fixed page-wide particle background */}
      <GlobalParticleBackground />

      {/* All content above particles */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <div className="bg-surface">
            <WhyExists />
          </div>
          <div className="bg-white">
            <Features />
          </div>
          <div className="bg-surface">
            <ExampleOutput />
          </div>
          <div className="bg-white">
            <HowItWorks />
          </div>
          <div className="bg-surface">
            <Pricing />
          </div>
          <div className="bg-white">
            <FAQ />
          </div>
          <div className="bg-surface">
            <CTA />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;

import { motion } from 'framer-motion';
import { Shield, Github, FileText, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

export function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-canvas border border-border rounded-2xl p-8 md:p-12 overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6">
              <Shield className="w-8 h-8 text-secondary" />
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
              Get a safety grade on your agents
            </h2>
            <p className="text-lg text-muted mb-8 max-w-xl mx-auto">
              In the next PR. Install takes less than a minute.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button size="lg" className="gap-2">
                <Github className="w-4 h-4" />
                Install GitHub App
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <ExternalLink className="w-4 h-4" />
                View Demo Repo
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <FileText className="w-4 h-4" />
                See Sample Report
              </Button>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                Free tier available
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                SOC 2 compliant
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

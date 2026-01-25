import { Shield } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    product: ['Features', 'Pricing', 'Documentation', 'Demo Repo'],
    resources: ['Sample Report', 'GitHub Marketplace', 'API Reference'],
    legal: ['Privacy', 'Terms', 'Security'],
  };

  return (
    <footer className="py-16">
      <div className="max-w-6xl mx-auto px-6 bg-white/[0.02] backdrop-blur-sm rounded-2xl p-8 border border-white/10">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="/" className="flex items-center gap-2 text-white mb-4">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-mono text-sm font-medium">Flexdash</span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              The PR check that stops unsafe agent changes before they ship.
              Deterministic, auditable, CI-native.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              {links.product.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {links.legal.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm font-mono">
            © {currentYear} Flexdash
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-blink" />
            <span className="text-white/50 text-sm font-mono">Protecting your agents</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

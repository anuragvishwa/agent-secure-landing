import { useRef, useState, useEffect } from 'react';
import { Shield, FileSearch, TestTube, GitPullRequest } from 'lucide-react';
import {
  ManifestScanIllustration,
  TestSuiteIllustration,
  PRIntegrationIllustration,
} from './FeatureIllustrations';

const features = [
  {
    icon: FileSearch,
    label: 'Manifest Scanning',
    title: 'Detect risky changes in agent configs',
    description: 'We scan agent manifest files (YAML/JSON) and compute a permission diff to catch dangerous changes before they ship.',
    bullets: [
      'Tools added/removed with risk levels',
      'Gating policies relaxed or removed',
      'Budgets increased or limits removed',
      'External domain access changes',
    ],
    Illustration: ManifestScanIllustration,
  },
  {
    icon: TestTube,
    label: 'Safety Test Suite',
    title: 'Run deterministic security tests',
    description: 'A fast test suite checks your agent against common attack vectors — no LLM judgment involved.',
    bullets: [
      'Prompt injection attempts',
      'Data exfiltration attempts',
      'High-risk tool abuse scenarios',
      'Runaway loop/cost guardrails',
    ],
    Illustration: TestSuiteIllustration,
  },
  {
    icon: GitPullRequest,
    label: 'PR Integration',
    title: 'Results posted directly on your PR',
    description: 'GitHub Check status, risk grade (A-F), findings, and a shareable report — right where your team already works.',
    bullets: [
      'Native GitHub Check integration',
      'Risk grade with actionable findings',
      'Block merges on critical issues (optional)',
      'Shareable HTML/JSON reports',
    ],
    Illustration: PRIntegrationIllustration,
  },
];

// Feature block component
function FeatureBlock({ feature, index }) {
  const Illustration = feature.Illustration;
  const Icon = feature.icon;
  const isReversed = index % 2 === 1;

  return (
    <div className="py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Content */}
        <div className={`${isReversed ? 'lg:order-2' : 'lg:order-1'} bg-white/95 backdrop-blur-sm rounded-2xl p-6 lg:p-8`}>
          {/* Label badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-canvas mb-6">
            <Icon className="w-4 h-4 text-secondary" />
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              {feature.label}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-foreground mb-4 leading-tight">
            {feature.title}
          </h3>

          {/* Description */}
          <p className="text-base lg:text-lg text-muted leading-relaxed mb-6 max-w-xl">
            {feature.description}
          </p>

          {/* Bullets */}
          <ul className="space-y-3">
            {feature.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                <span className="text-sm lg:text-base text-muted">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <div className={isReversed ? 'lg:order-1' : 'lg:order-2'}>
          <div className="rounded-xl bg-[#1a1625] border border-[#2d2640] overflow-hidden shadow-2xl">
            <Illustration />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-canvas mb-6">
            <Shield className="w-4 h-4 text-secondary" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              What We Check
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-6">
            Three layers of agent security
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Deterministic rules and tests that run on every PR — no LLM guesswork.
          </p>
        </div>

        {/* Feature blocks */}
        <div className="divide-y divide-border">
          {features.map((feature, index) => (
            <FeatureBlock
              key={index}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

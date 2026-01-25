import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Is this a code review tool?',
    answer: "No. We don't review your application code. We scan agent configs for security + governance risks. Your source code stays untouched.",
  },
  {
    question: 'Do you call an LLM to judge safety?',
    answer: "MVP: No. Checks are deterministic rules + deterministic tests. Optionally later: \"dynamic evaluation mode\" for deeper analysis. But the core checks are always deterministic.",
  },
  {
    question: 'Will this block merges?',
    answer: "Optional. You can run in Monitor mode (reports only) or Enforce mode (fail check on critical issues). Your team stays in control.",
  },
  {
    question: 'Can it work with any agent framework?',
    answer: "Yes. If you can represent your agent's tools/policies in a manifest (YAML or JSON), we can scan it. We support common patterns out of the box.",
  },
  {
    question: 'What do you store?',
    answer: "Only the agent manifest(s) under scan, findings + test outcomes, and report artifacts (optional retention). We do not need or store your full codebase.",
  },
];

function FAQItem({ faq, isOpen, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="border-b border-white/10"
    >
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span className="font-medium text-white group-hover:text-primary transition-colors">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-white/50 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/60 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 bg-white/[0.02] backdrop-blur-sm rounded-2xl p-8 border border-white/10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-6">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="font-mono text-xs text-white/60 uppercase tracking-widest">FAQ</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-white/60">
            Everything you need to know about Flexdash.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden">
          <div className="px-6">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>

        {/* Contact prompt */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-sm text-white/50 mt-8"
        >
          Have more questions?{' '}
          <a href="#" className="text-primary hover:underline">
            Get in touch
          </a>
        </motion.p>
      </div>
    </section>
  );
}

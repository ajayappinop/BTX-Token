import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Download, ArrowRight, BookOpen, Target, Coins, Building } from 'lucide-react';
import { brandIconGradient, glowOrbBlue, section, sectionDesc, sectionLabel, sectionTitle } from '../lib/themeClasses';

const whitepaperSections = [
  {
    icon: Target,
    title: 'Vision & Mission',
    description: 'Building a comprehensive crypto ecosystem that bridges decentralized and centralized finance.',
  },
  {
    icon: Coins,
    title: 'Tokenomics',
    description: 'Detailed breakdown of token allocation, distribution schedule, and economic model.',
  },
  {
    icon: Building,
    title: 'Exchange Development',
    description: 'Technical roadmap for BITXON Exchange, featuring spot trading and advanced features.',
  },
  {
    icon: BookOpen,
    title: 'Full Documentation',
    description: 'Complete technical specifications, smart contract audits, and governance framework.',
  },
];

export const Whitepaper = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="whitepaper"
      ref={ref}
      className={`section-padding relative overflow-hidden ${section}`}
      data-testid="whitepaper-section"
    >
      <div className={`bottom-0 right-0 ${glowOrbBlue}`} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={sectionLabel}>Whitepaper</span>
          <h2 className={sectionTitle}>
            Deep Dive Into BITXON
          </h2>
          <p className={`${sectionDesc} max-w-3xl mx-auto`}>
            Our comprehensive whitepaper covers everything from technical architecture to long-term vision
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Document Preview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 md:p-12 border border-t-blue/25">
              <div className={`w-20 h-20 rounded-2xl mx-auto mb-8 ${brandIconGradient}`}>
                <FileText size={40} />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-t-heading text-center mb-4">
                BITXON Whitepaper v1.0
              </h3>
              <p className="text-t-muted text-center mb-8">
                The complete guide to understanding the BITXON ecosystem, tokenomics, and future roadmap.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-neon-gradient">24</p>
                  <p className="text-t-muted text-xs">Pages</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-neon-gradient">v1.0</p>
                  <p className="text-t-muted text-xs">Version</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-neon-gradient">EN</p>
                  <p className="text-t-muted text-xs">Language</p>
                </div>
              </div>

              {/* Download Button */}
              <motion.a
                href="/whitepaper"
                className="btn-primary w-full flex items-center justify-center gap-2 text-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="whitepaper-download-btn"
              >
                <Download size={20} />
                View Whitepaper
              </motion.a>

              <p className="text-t-muted text-xs text-center mt-4">
                PDF available for download
              </p>
            </div>
          </motion.div>

          {/* Right: Sections */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-t-heading mb-6">What's Inside</h3>
            
            {whitepaperSections.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="card-glass p-5 flex items-start gap-4 group cursor-pointer"
                data-testid={`whitepaper-section-${index}`}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-t-blue/10 flex items-center justify-center group-hover:bg-t-blue/20 transition-colors">
                  <item.icon size={24} className="text-t-green" />
                </div>
                <div className="flex-1">
                  <h4 className="text-t-heading font-semibold mb-1 group-hover:text-t-green transition-colors flex items-center gap-2">
                    {item.title}
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-t-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Bottom Note */}
            <div className="pt-4 border-t border-t-border/40">
              <p className="text-t-muted text-sm">
                Whitepaper is regularly updated with the latest developments and roadmap changes.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Whitepaper;

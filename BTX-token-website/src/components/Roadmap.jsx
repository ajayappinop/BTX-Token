import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Circle, CircleDot } from 'lucide-react';
import { brandIconGradient, glowOrbBlue, glowOrbGreen, section, sectionDesc, sectionLabel, sectionTitle } from '../lib/themeClasses';

const brandGradientGlow = 'shadow-[0_0_18px_rgba(0,180,255,0.4),0_0_12px_rgba(57,255,20,0.25)]';
const brandGradientDot = 'bg-gradient-to-br from-t-blue to-t-green shadow-[0_0_10px_rgba(57,255,20,0.45)]';

const roadmapPhases = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    status: 'completed',
    items: [
      'Token creation & smart contract deployment',
      'Brand identity & website launch',
      'Community building on Telegram & X',
      'Initial marketing campaigns',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Launch & Growth',
    status: 'active',
    items: [
      'PancakeSwap listing',
      'CoinGecko & CoinMarketCap listings',
      'Influencer partnerships',
      'Holder milestone rewards',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Ecosystem Expansion',
    status: 'upcoming',
    items: [
      'Staking platform launch',
      'Strategic partnerships',
      'Cross-chain bridge development',
      'Mobile app development',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Exchange Beta',
    status: 'upcoming',
    items: [
      'BITXON Exchange beta launch',
      'KYC/AML integration',
      'Fiat on-ramp partnerships',
      'Advanced trading features',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Full Ecosystem',
    status: 'upcoming',
    items: [
      'BITXON Exchange full launch',
      'Global expansion',
      'Institutional trading desk',
      'Continuous innovation & growth',
    ],
  },
];

const statusStyles = {
  completed: {
    badge: `${brandIconGradient} ${brandGradientGlow}`,
    dot: brandGradientDot,
    node: `${brandIconGradient} ${brandGradientGlow}`,
    phaseLabel: 'text-t-green',
  },
  active: {
    badge: `${brandIconGradient} ${brandGradientGlow} animate-roadmap-icon-active`,
    dot: `${brandGradientDot} animate-roadmap-dot-active`,
    node: `${brandIconGradient} ${brandGradientGlow} animate-pulse-glow`,
    phaseLabel: 'text-t-green',
  },
  upcoming: {
    badge: 'bg-t-card border-2 border-t-blue/25',
    dot: 'bg-t-border-neutral',
    node: 'bg-t-border-neutral',
    phaseLabel: 'text-t-muted',
  },
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'completed':
      return <Check size={16} className="text-t-on-accent" strokeWidth={2.5} />;
    case 'active':
      return <CircleDot size={16} className="text-t-on-accent" strokeWidth={2.5} />;
    default:
      return <Circle size={14} className="text-t-muted" strokeWidth={2} />;
  }
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export const Roadmap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="roadmap"
      ref={ref}
      className={section}
      data-testid="roadmap-section"
    >
      <div className={`top-0 right-0 ${glowOrbBlue}`} />
      <div className={`bottom-0 left-0 ${glowOrbGreen}`} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={sectionLabel}>Roadmap</span>
          <h2 className={sectionTitle}>Our Journey to Success</h2>
          <p className={`${sectionDesc} max-w-3xl mx-auto`}>
            A clear path from token launch to building a comprehensive crypto ecosystem
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 w-px h-full origin-top bg-gradient-to-b from-t-blue via-t-green to-t-border-neutral"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          <div className="space-y-12 lg:space-y-16">
            {roadmapPhases.map((phase, index) => {
              const styles = statusStyles[phase.status];

              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-12 ${
                    index % 2 === 0 ? '' : 'lg:flex-row-reverse'
                  }`}
                  data-testid={`roadmap-phase-${index}`}
                >
                  <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:col-start-2 lg:pl-12'}`}>
                    <div className={`card-glass p-6 md:p-8 ${phase.status === 'active' ? 'border-t-green/50' : ''}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <motion.span
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${styles.badge}`}
                          initial={{ scale: 0, rotate: -90 }}
                          animate={isInView ? { scale: 1, rotate: 0 } : {}}
                          transition={{
                            type: 'spring',
                            stiffness: 260,
                            damping: 18,
                            delay: index * 0.15 + 0.2,
                          }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {getStatusIcon(phase.status)}
                        </motion.span>
                        <span className={`${styles.phaseLabel} text-sm font-semibold`}>{phase.phase}</span>
                        {phase.status === 'active' && (
                          <motion.span
                            className="text-xs px-2 py-1 bg-t-green/10 text-t-green rounded-full border border-t-green/30"
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            In Progress
                          </motion.span>
                        )}
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold text-t-heading mb-4 text-left">{phase.title}</h3>

                      <motion.ul
                        className="space-y-3"
                        variants={listVariants}
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                      >
                        {phase.items.map((item, itemIndex) => (
                          <motion.li
                            key={itemIndex}
                            className="flex items-start gap-3 text-left"
                            variants={listItemVariants}
                          >
                            <motion.span
                              className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${styles.dot}`}
                              initial={{ scale: 0 }}
                              animate={isInView ? { scale: 1 } : {}}
                              transition={{
                                type: 'spring',
                                stiffness: 400,
                                damping: 15,
                                delay: index * 0.15 + itemIndex * 0.08 + 0.3,
                              }}
                            />
                            <span
                              className={`text-sm ${
                                phase.status === 'completed'
                                  ? 'text-t-muted line-through'
                                  : phase.status === 'active'
                                    ? 'text-t-body'
                                    : 'text-t-muted'
                              }`}
                            >
                              {item}
                            </span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </div>

                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-8 items-center justify-center">
                    {phase.status === 'active' && (
                      <span className="absolute w-6 h-6 rounded-full bg-gradient-to-br from-t-blue/40 to-t-green/40 animate-roadmap-node-ping" />
                    )}
                    <motion.div
                      className={`relative w-6 h-6 rounded-full border-4 border-t-card ${styles.node}`}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                        delay: index * 0.15 + 0.25,
                      }}
                      whileHover={{ scale: 1.2 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 text-center"
        >
          <p className="text-t-dim text-sm">
            Roadmap is subject to change based on market conditions and community feedback
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Roadmap;

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Target, 
  Rocket, 
  Shield, 
  Globe, 
  Zap, 
  TrendingUp, 
  Users, 
  Building, 
  Coins,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Lock,
  BarChart3,
  Layers
} from 'lucide-react';

import BrandWordmark from '../components/BrandWordmark';
import ThemeToggle from '../components/ThemeToggle';

const LOGO_ICON_URL = '/images/bitxon-logo.png?v=2';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Section Component
const Section = ({ children, className = '', id = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={`py-20 md:py-28 ${className}`}
    >
      {children}
    </motion.section>
  );
};

// Mission Values
const missionValues = [
  {
    icon: Shield,
    title: 'Security & Trust',
    description: 'We prioritize the safety of our community\'s assets with enterprise-grade security protocols, regular audits, and transparent operations.'
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Every decision we make is guided by our community. We believe in collective growth where success is shared among all stakeholders.'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'We continuously push boundaries, adopting cutting-edge technology to deliver faster, more efficient, and user-friendly solutions.'
  },
  {
    icon: Globe,
    title: 'Global Accessibility',
    description: 'We\'re building infrastructure that empowers anyone, anywhere to participate in the digital economy without barriers.'
  }
];

// Why Different Points
const differentiators = [
  {
    title: 'Real Utility, Not Speculation',
    description: 'Unlike countless tokens that rely solely on hype and speculation, BITXON is engineered with tangible utility at its core. Every token serves a purpose within our expanding ecosystem.',
    icon: Coins
  },
  {
    title: 'Ecosystem-Backed Token',
    description: 'BITXON isn\'t just a standalone token — it\'s the foundation of the BITXON ecosystem, designed to power trading, staking, governance, and future platform features.',
    icon: Building
  },
  {
    title: 'Sustainable Tokenomics',
    description: 'Our carefully designed token distribution ensures long-term sustainability, with allocations dedicated to liquidity, development, marketing, and community rewards.',
    icon: BarChart3
  },
  {
    title: 'Transparent Development',
    description: 'We maintain complete transparency with our community through regular updates, public roadmaps, and open communication channels.',
    icon: Lock
  }
];

// Ecosystem Components
const ecosystemPillars = [
  {
    phase: '01',
    title: 'BITXON Token',
    subtitle: 'Foundation Layer',
    description: 'The native utility token powering all ecosystem transactions, governance, and rewards. Built on BNB Chain for speed and efficiency.',
    features: ['Trading Fee Discounts', 'Staking Rewards', 'Governance Rights', 'VIP Access']
  },
  {
    phase: '02',
    title: 'BITXON Exchange',
    subtitle: 'Trading Infrastructure',
    description: 'A next-generation centralized exchange offering spot trading, advanced charting, and institutional-grade security.',
    features: ['Spot Trading', 'Advanced Charts', 'Secure Wallets', 'Fast Execution']
  },
  {
    phase: '03',
    title: 'BITXON Launchpad',
    subtitle: 'Growth Engine',
    description: 'Exclusive access to vetted token launches and IDO opportunities for BITXON holders, creating additional value streams.',
    features: ['Early Access', 'Vetted Projects', 'Allocation Tiers', 'Fair Launch']
  },
  {
    phase: '04',
    title: 'BITXON Ecosystem',
    subtitle: 'Future Expansion',
    description: 'Continuous expansion into DeFi, NFTs, and cross-chain solutions, ensuring BITXON remains at the forefront of innovation.',
    features: ['DeFi Integration', 'Cross-Chain', 'NFT Support', 'API Access']
  }
];

// Vision Timeline
const visionTimeline = [
  {
    year: '2026',
    title: 'Foundation & Launch',
    points: [
      'Token launch on BNB Chain',
      'Community building & growth',
      'Strategic partnerships',
      'Exchange development begins'
    ]
  },
  {
    year: '2026',
    title: 'Exchange Launch',
    points: [
      'BITXON Exchange beta release',
      'Full exchange launch',
      'Staking platform activation',
      'Mobile app development'
    ]
  },
  {
    year: '2027',
    title: 'Global Expansion',
    points: [
      'Multi-region expansion',
      'Institutional trading desk',
      'Advanced trading features',
      'Cross-chain integration'
    ]
  },
  {
    year: '2028+',
    title: 'Ecosystem Maturity',
    points: [
      'Full ecosystem deployment',
      'DAO governance transition',
      'Industry leadership position',
      'Continuous innovation'
    ]
  }
];

export const AboutPage = () => {
  return (
    <div className="min-h-screen theme-page noise-overlay transition-colors duration-300" data-testid="about-page">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-t-border bg-t-elevated/90 shadow-theme-nav">
        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={LOGO_ICON_URL} alt="BITXON" className="h-8 w-8 object-contain" />
            <BrandWordmark className="text-lg font-bold text-t-heading" />
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link 
              to="/" 
              className="flex items-center gap-2 text-t-muted hover:text-t-green transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="hidden sm:inline">Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,180,255,0.15),transparent)]" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#00B4FF]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#39FF14]/5 rounded-full blur-3xl" />
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-[#00B4FF]/10 border border-[#00B4FF]/30 px-4 py-2 rounded-full text-sm text-[#39FF14] font-medium mb-8"
            >
              <Sparkles size={16} />
              About BITXON
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Building the Future of
              <span className="block text-[#39FF14]">Cryptocurrency Trading</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#9A9B9F] max-w-3xl mx-auto leading-relaxed">
              BITXON is more than a token — it's the foundation of a comprehensive crypto ecosystem 
              designed to bridge decentralized and centralized finance, empowering traders and 
              investors worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Mission Section */}
      <Section className="bg-black" id="mission">
        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-[#00B4FF] text-sm font-semibold tracking-widest uppercase">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Democratizing Access to
              <span className="text-[#39FF14]"> Advanced Trading</span>
            </h2>
            <p className="text-[#9A9B9F] text-lg max-w-3xl mx-auto">
              We believe everyone deserves access to professional-grade trading infrastructure. 
              Our mission is to eliminate barriers and create an inclusive ecosystem where 
              anyone can participate in the digital economy.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {missionValues.map((value, index) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="group relative"
              >
                <div className="relative h-full bg-gradient-to-b from-[#12141a] to-[#0f1012] border border-[#2a2d35] rounded-2xl p-8 overflow-hidden hover:border-[#00B4FF]/50 transition-all duration-500">
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#00B4FF]/0 to-[#00B4FF]/0 group-hover:from-[#00B4FF]/5 group-hover:to-transparent transition-all duration-500" />
                  
                  {/* Icon */}
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon size={26} className="text-black" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-[#39FF14] transition-colors">
                    {value.title}
                  </h3>
                  <p className="relative text-[#8A8B90] leading-relaxed">
                    {value.description}
                  </p>
                  
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Why BITXON is Different Section */}
      <Section className="bg-gradient-to-b from-[#000000] via-[#0f1012] to-[#000000]" id="different">
        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-[#00B4FF] text-sm font-semibold tracking-widest uppercase">
              Why We're Different
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Not Just Another Token
            </h2>
            <p className="text-[#9A9B9F] text-lg max-w-3xl mx-auto">
              In a market flooded with speculative tokens and empty promises, BITXON stands apart 
              with real utility, transparent development, and a clear path to sustainable growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="group relative"
              >
                <div className="relative flex gap-6 p-8 bg-[#12141a]/50 border border-[#2a2d35] rounded-2xl overflow-hidden hover:border-[#00B4FF]/30 transition-all duration-300">
                  {/* Number indicator */}
                  <div className="absolute top-4 right-4 text-6xl font-bold text-[#2a2d35] group-hover:text-[#00B4FF]/20 transition-colors">
                    0{index + 1}
                  </div>
                  
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#00B4FF]/10 flex items-center justify-center text-[#39FF14] group-hover:bg-[#00B4FF]/20 transition-colors">
                    <item.icon size={24} />
                  </div>
                  
                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#39FF14] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#8A8B90] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* The Ecosystem Section */}
      <Section className="bg-black relative overflow-hidden" id="ecosystem">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00B4FF]/30 to-transparent" />
          <div className="absolute top-2/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00B4FF]/20 to-transparent" />
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00B4FF]/30 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 relative z-10">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-[#00B4FF] text-sm font-semibold tracking-widest uppercase">
              The Ecosystem
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Built Around <span className="text-[#39FF14]">Real Utility</span>
            </h2>
            <p className="text-[#9A9B9F] text-lg max-w-3xl mx-auto">
              Every component of the BITXON ecosystem is designed to work together seamlessly, 
              creating compounding value for token holders and users alike.
            </p>
          </motion.div>

          <div className="space-y-6">
            {ecosystemPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                variants={fadeInUp}
                className="group"
              >
                <div className="relative bg-gradient-to-r from-[#12141a] via-[#15171c] to-[#12141a] border border-[#2a2d35] rounded-2xl p-8 md:p-10 overflow-hidden hover:border-[#00B4FF]/30 transition-all duration-500">
                  {/* Phase number */}
                  <div className="absolute top-6 right-6 md:top-10 md:right-10">
                    <span className="text-5xl md:text-6xl font-bold text-[#2a2d35] group-hover:text-[#00B4FF]/30 transition-colors">
                      {pillar.phase}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left content */}
                    <div>
                      <span className="text-[#00B4FF] text-sm font-medium tracking-wider uppercase">
                        {pillar.subtitle}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4 group-hover:text-[#39FF14] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-[#8A8B90] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                    
                    {/* Right features */}
                    <div className="grid grid-cols-2 gap-4">
                      {pillar.features.map((feature, fIndex) => (
                        <div 
                          key={feature}
                          className="flex items-center gap-3 bg-black/50 rounded-xl px-4 py-3"
                        >
                          <CheckCircle size={18} className="text-[#39FF14] flex-shrink-0" />
                          <span className="text-white text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Bottom progress line */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#00B4FF] to-[#39FF14]" style={{ width: `${(index + 1) * 25}%` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Long-Term Vision Section */}
      <Section className="bg-gradient-to-b from-[#000000] via-[#0f1012] to-[#000000]" id="vision">
        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-[#00B4FF] text-sm font-semibold tracking-widest uppercase">
              Long-Term Vision
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Building for the <span className="text-[#39FF14]">Future</span>
            </h2>
            <p className="text-[#9A9B9F] text-lg max-w-3xl mx-auto">
              BITXON isn't a short-term project — we're building infrastructure designed to 
              grow and evolve over years, not months. Here's our vision for the future.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00B4FF] via-[#39FF14] to-[#00B4FF]/30" />

            <div className="space-y-12">
              {visionTimeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  variants={fadeInUp}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-[#00B4FF] to-[#39FF14] shadow-[0_0_20px_rgba(0,180,255,0.5)]" />
                  
                  {/* Year badge */}
                  <div className={`md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-end md:pr-16' : 'md:justify-start md:pl-16'}`}>
                    <div className="ml-16 md:ml-0">
                      <span className="inline-block px-6 py-2 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] text-black font-bold text-xl rounded-full">
                        {item.year}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content card */}
                  <div className={`md:w-1/2 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16'}`}>
                    <div className="bg-[#12141a] border border-[#2a2d35] rounded-2xl p-6 hover:border-[#00B4FF]/30 transition-colors">
                      <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                      <ul className="space-y-3">
                        {item.points.map((point, pIndex) => (
                          <li key={pIndex} className="flex items-start gap-3">
                            <ArrowRight size={16} className="text-[#39FF14] mt-1 flex-shrink-0" />
                            <span className="text-[#8A8B90]">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-black">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            className="relative bg-gradient-to-br from-[#12141a] via-[#15171c] to-[#12141a] border border-[#00B4FF]/30 rounded-3xl p-10 md:p-16 text-center overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,180,255,0.15),transparent_70%)]" />
            
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#00B4FF] rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#00B4FF] rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#00B4FF] rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#00B4FF] rounded-br-3xl" />
            
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Join the Revolution?
              </h2>
              <p className="text-[#9A9B9F] text-lg mb-8 max-w-2xl mx-auto">
                Be part of the BITXON ecosystem and help shape the future of cryptocurrency trading. 
                Early supporters will benefit from exclusive perks and opportunities.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] text-black font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,180,255,0.3)]"
                >
                  Buy $BTX Now
                  <ArrowRight size={18} />
                </button>
                <Link
                  to="/whitepaper"
                  className="inline-flex items-center gap-2 border-2 border-[#4A4B50] hover:border-[#39FF14] text-[#D5D5D0] hover:text-[#39FF14] font-semibold px-8 py-4 rounded-xl transition-all"
                >
                  Read Whitepaper
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#2a2d35]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[#6B6D75] text-sm">
            <p>&copy; {new Date().getFullYear()} BITXON. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/" className="hover:text-[#39FF14] transition-colors">Home</Link>
              <Link to="/whitepaper" className="hover:text-[#39FF14] transition-colors">Whitepaper</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;

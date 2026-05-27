import { motion } from 'framer-motion';
import { ArrowRight, FileText, Copy, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import ParticleBackground from './ParticleBackground';
import {
  BRAND_NAME,
  LOGO_URL,
  TOKEN_SYMBOL,
  TAGLINE,
  HEADLINE,
  CONTRACT_ADDRESS,
} from '../config/brand';
import { btnOutline, btnPrimary, chipCard, themeCard, themeCardHover } from '../lib/themeClasses';

export const Hero = () => {
  const [copied, setCopied] = useState(false);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-t-page bg-circuit"
      data-testid="hero-section"
    >
      <ParticleBackground />

      <div className="absolute inset-0 hero-radial-blue" />
      <div className="absolute inset-0 hero-radial-green" />
      <div className="absolute inset-0 hero-grid-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 xl:px-16 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full py-32 lg:py-0">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 bg-t-blue/10 border border-t-blue/35 px-4 py-2 rounded-full text-sm text-t-green font-medium tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-t-green opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-t-blue" />
                </span>
                {TAGLINE}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
              data-testid="hero-headline"
            >
              <span className="hero-headline-primary text-t-heading block">{HEADLINE.split(' ').slice(0, 3).join(' ')}</span>
              <span className="hero-headline-gradient block">{HEADLINE.split(' ').slice(3).join(' ')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-t-muted max-w-xl mb-8 leading-relaxed"
              data-testid="hero-subheadline"
            >
              {BRAND_NAME} powers a revolutionary ecosystem connecting DeFi and CeFi.
              Join thousands building the future of cryptocurrency exchange.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <motion.button
                type="button"
                className={`group relative overflow-hidden ${btnPrimary} px-8 py-4 text-base flex items-center justify-center gap-2`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="hero-buy-btn"
              >
                <span className="relative z-10">Buy ${TOKEN_SYMBOL}</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                onClick={() => scrollToSection('#whitepaper')}
                className={`group ${btnOutline} px-8 py-4 text-base flex items-center justify-center gap-2`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="hero-whitepaper-btn"
              >
                <FileText size={18} />
                Read Whitepaper
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {[
                { label: 'Token', value: `$${TOKEN_SYMBOL}`, highlight: true },
                { label: 'Network', value: 'BNB Chain', highlight: false },
                { label: 'Supply', value: '100 Million', highlight: false },
                { label: 'Status', value: 'Live', highlight: true },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`${themeCard} ${themeCardHover} p-4 text-center`}
                >
                  <p className="text-t-dim text-xs uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className={`font-bold text-sm ${stat.highlight ? 'text-t-green' : 'text-t-heading'}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="order-1 lg:order-2 relative flex items-center justify-center"
          >
            <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] rounded-full border border-t-blue/20" />
            <div className="absolute w-[260px] h-[260px] md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] rounded-full border border-t-green/25" />
            <div className="absolute w-[220px] h-[220px] md:w-[280px] md:h-[280px] lg:w-[310px] lg:h-[310px] rounded-full bg-gradient-to-br from-t-blue/15 to-t-green/10" />

            <motion.div
              animate={{
                boxShadow: [
                  '0 0 60px 30px rgb(var(--t-blue) / 0.12)',
                  '0 0 80px 40px rgb(var(--t-green) / 0.15)',
                  '0 0 60px 30px rgb(var(--t-blue) / 0.12)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[180px] h-[180px] md:w-[250px] md:h-[250px] lg:w-[280px] lg:h-[280px] rounded-full"
            />

            <motion.img
              src={LOGO_URL}
              alt={`${BRAND_NAME} Token`}
              className="relative z-10 w-[200px] h-[200px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] object-contain drop-shadow-[0_0_50px_rgb(var(--t-blue)/0.35)]"
              animate={{ rotateY: [0, 5, 0, -5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              data-testid="hero-logo"
            />

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute left-[58%] -translate-x-1/2 top-0 md:top-2 lg:top-4 z-20 ${chipCard} px-4 py-2.5 text-sm whitespace-nowrap`}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-t-green animate-pulse" />
                <span className="text-t-dim text-xs">Current Price</span>
              </div>
              <span className="text-t-cyan font-bold">$0.4523</span>
              <span className="text-t-green text-xs ml-1.5">+2.33%</span>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute bottom-5 left-0 md:bottom-10 lg:bottom-16 ${chipCard} border-t-green/25 px-4 py-2.5 text-sm`}
            >
              <span className="text-t-dim text-xs block mb-0.5">Holders</span>
              <span className="text-t-heading font-bold">2,550+</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-6 left-0 right-0 z-20"
      >
        <div className="max-w-3xl mx-auto px-6">
          <div className={`${chipCard} backdrop-blur-md rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4`}>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-t-green rounded-full animate-pulse" />
              <span className="text-t-dim text-sm">Contract:</span>
              <code className="text-t-cyan text-sm font-mono">{CONTRACT_ADDRESS}</code>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleCopy}
                className="text-t-dim hover:text-t-green transition-colors p-2"
                data-testid="copy-contract-hero"
                aria-label="Copy contract address"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
              <span
                className="text-t-blue flex items-center gap-1 text-sm font-medium cursor-default"
                data-testid="hero-bscscan-label"
              >
                BscScan <ExternalLink size={14} />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

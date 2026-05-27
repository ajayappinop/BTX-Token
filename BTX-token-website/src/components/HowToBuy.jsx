import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wallet, ArrowDownUp, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { brandIconGradient, btnPrimary, glowOrbBlue, sectionAlt, sectionDesc, sectionLabel, sectionTitle } from '../lib/themeClasses';

const steps = [
  {
    step: 1,
    icon: Wallet,
    title: 'Create a Wallet',
    description: 'Download MetaMask or Trust Wallet and set up your wallet. Make sure to securely store your seed phrase.',
  },
  {
    step: 2,
    icon: () => <span className="text-xl font-bold text-t-on-accent tracking-tight">BNB</span>,
    title: 'Add BNB',
    description: 'Purchase BNB from an exchange like Binance and transfer it to your wallet address.',
  },
  {
    step: 3,
    icon: ExternalLink,
    title: 'Connect to PancakeSwap',
    description: 'Go to PancakeSwap and connect your wallet. Make sure you\'re on the BNB Smart Chain network.',
  },
  {
    step: 4,
    icon: ArrowDownUp,
    title: 'Swap for $BTX',
    description: 'Enter the $BTX contract address, set your slippage to 5-10%, and swap your BNB for $BTX tokens.',
  },
];

export const HowToBuy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [copied, setCopied] = useState(false);

  const contractAddress = '0x7962f32a587c49ad4235ddc5982a0ae1945a2c01';

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="how-to-buy"
      ref={ref}
      className={`section-padding relative overflow-hidden ${sectionAlt} bg-gradient-to-b from-t-panel via-t-panel-mid to-t-panel`}
      data-testid="how-to-buy-section"
    >
      <div className={`top-1/2 left-0 ${glowOrbBlue}`} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={sectionLabel}>How to Buy</span>
          <h2 className={sectionTitle}>Get $BTX in 4 Simple Steps</h2>
          <p className={`${sectionDesc} max-w-3xl mx-auto`}>
            Follow these easy steps to become a $BTX holder and join the BITXON ecosystem
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10 mb-14">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-glass p-6 relative group overflow-hidden"
              data-testid={`how-to-buy-step-${index}`}
            >
              <span
                className="pointer-events-none absolute bottom-0 right-1 select-none font-['Outfit',sans-serif] font-black tabular-nums leading-none tracking-tighter text-[6.75rem] text-t-heading/[0.07] [font-synthesis:none] [-webkit-text-stroke:0]"
                aria-hidden="true"
              >
                {item.step}
              </span>

              {/* Icon */}
              <motion.div
                className={`relative z-10 w-14 h-14 rounded-xl ${brandIconGradient} flex items-center justify-center mb-4 text-t-on-accent shadow-[0_0_18px_rgba(0,180,255,0.35),0_0_10px_rgba(57,255,20,0.2)] group-hover:shadow-[0_0_22px_rgba(57,255,20,0.45)] transition-shadow duration-300`}
                whileHover={{ scale: 1.08, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                {typeof item.icon === 'function' ? (
                  <item.icon />
                ) : (
                  <item.icon size={28} strokeWidth={2} />
                )}
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-t-heading mb-2">{item.title}</h3>
                <p className="text-t-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contract Address & Buy Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass rounded-2xl p-8 md:p-12 text-center border border-t-blue/25"
        >
          <h3 className="text-xl md:text-2xl font-bold text-t-heading mb-4">
            Contract Address
          </h3>
          
          {/* Contract Display */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <code className="text-t-green text-sm md:text-base bg-t-panel px-4 md:px-6 py-3 rounded-xl font-mono break-all border border-t-border">
              {contractAddress}
            </code>
            <button
              onClick={handleCopy}
              className="p-3 rounded-xl bg-t-panel hover:bg-t-blue/15 transition-colors text-t-green border border-t-border"
              data-testid="copy-contract-btn"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>

          {/* Buy Button */}
          <motion.button
            type="button"
            className="btn-primary inline-flex items-center gap-2 text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            data-testid="pancakeswap-buy-btn"
          >
            Buy $BTX on PancakeSwap
            <ExternalLink size={20} />
          </motion.button>

          <p className="text-t-muted text-sm mt-4">
            Always verify the contract address before swapping
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowToBuy;

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Coins, Lock, Users, Megaphone, Code, Handshake } from 'lucide-react';
import { TOTAL_SUPPLY, TOTAL_SUPPLY_DISPLAY } from '../config/brand';
import { brandIconGradient, glowOrbBlue, section, sectionDesc, sectionTitle, themeCard } from '../lib/themeClasses';

const LOGO_ICON_URL = '/images/bitxon-logo.png?v=2';

const tokenomicsData = [
  { name: 'Liquidity Pool', value: 40, color: '#00B4FF', icon: Coins, description: 'Locked liquidity for stable trading' },
  { name: 'Marketing', value: 15, color: '#39FF14', icon: Megaphone, description: 'Growth & awareness campaigns' },
  { name: 'Development', value: 15, color: '#D5D5D0', icon: Code, description: 'Platform & exchange building' },
  { name: 'Ecosystem Rewards', value: 15, color: '#B8956E', icon: Users, description: 'Staking & community rewards' },
  { name: 'Team & Reserve', value: 10, color: '#6B5B35', icon: Lock, description: 'Vested team allocation' },
  { name: 'Partnerships', value: 5, color: '#8A8B90', icon: Handshake, description: 'Strategic collaborations' },
];

const tokenDetails = [
  { label: 'Token Name', value: 'BITXON' },
  { label: 'Symbol', value: '$BTX', highlight: true },
  { label: 'Network', value: 'BNB Chain' },
  { label: 'Standard', value: 'BEP-20' },
  { label: 'Total Supply', value: TOTAL_SUPPLY_DISPLAY },
  { label: 'Decimals', value: '18' },
];

export const Tokenomics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      id="tokenomics"
      ref={ref}
      className={section}
      data-testid="tokenomics-section"
    >
      <div className={`top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${glowOrbBlue}`} style={{ width: 800, height: 800 }} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-t-blue text-sm font-semibold tracking-widest uppercase">
            Tokenomics
          </span>
          <h2 className={`${sectionTitle} mt-3 mb-4`}>
            Token Distribution
          </h2>
          <p className={`${sectionDesc} max-w-2xl mx-auto`}>
            A balanced allocation designed for long-term growth and ecosystem sustainability
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-28 items-center">
          
          {/* Left - Premium Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Outer decorative rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[380px] h-[380px] md:w-[450px] md:h-[450px] rounded-full border border-dashed border-t-blue/25"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[420px] h-[420px] md:w-[500px] md:h-[500px] rounded-full border border-dashed border-t-green/15"
            />
            
            {/* Glow effect */}
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 60px 20px rgba(0,180,255,0.15)',
                  '0 0 80px 30px rgba(0,180,255,0.25)',
                  '0 0 60px 20px rgba(0,180,255,0.15)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[280px] h-[280px] md:w-[340px] md:h-[340px] rounded-full"
            />

            {/* Main chart container */}
            <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px]">
              {/* Segments */}
              {tokenomicsData.map((item, index) => {
                const startAngle = tokenomicsData.slice(0, index).reduce((acc, d) => acc + (d.value / 100) * 360, 0);
                const angle = (item.value / 100) * 360;
                const midAngle = startAngle + angle / 2;
                const isHovered = hoveredIndex === index;
                
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="absolute inset-0"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={item.color}
                        strokeWidth={isHovered ? "18" : "16"}
                        strokeDasharray={`${(item.value / 100) * 251.2} 251.2`}
                        strokeDashoffset={-tokenomicsData.slice(0, index).reduce((acc, d) => acc + (d.value / 100) * 251.2, 0)}
                        className="transition-all duration-300 cursor-pointer"
                        style={{
                          filter: isHovered ? `drop-shadow(0 0 10px ${item.color})` : 'none',
                        }}
                        initial={{ strokeDasharray: '0 251.2' }}
                        animate={isInView ? { strokeDasharray: `${(item.value / 100) * 251.2} 251.2` } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.15, ease: 'easeOut' }}
                      />
                    </svg>
                    
                    {/* Label pointer */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`absolute ${themeCard} px-4 py-2 z-20 border-t-blue/50`}
                        style={{
                          left: `${50 + 55 * Math.cos((midAngle - 90) * Math.PI / 180)}%`,
                          top: `${50 + 55 * Math.sin((midAngle - 90) * Math.PI / 180)}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <p className="text-t-heading font-semibold text-sm whitespace-nowrap">{item.name}</p>
                        <p className="text-t-green font-bold">{item.value}%</p>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.8, type: 'spring' }}
                  className="relative"
                >
                  {/* Outer glow */}
                  <div className="absolute inset-0 bg-[#00B4FF]/30 rounded-full blur-2xl scale-[2]" />
                  <div className="absolute inset-0 bg-[#39FF14]/20 rounded-full blur-xl scale-150" />
                  
                  {/* Logo container */}
                  <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-t-panel-alt via-t-panel to-t-page border-2 border-t-blue/50 flex items-center justify-center shadow-[0_0_40px_rgb(var(--t-blue)/0.35)]">
                    <motion.img
                      src={LOGO_ICON_URL}
                      alt="BITXON"
                      className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-[0_0_20px_rgba(57,255,20,0.5)]"
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating stat badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className={`absolute -left-4 md:left-0 top-1/4 ${themeCard} px-4 py-3`}
            >
              <p className="text-t-dim text-xs">Total Supply</p>
              <p className="text-t-green font-bold text-lg">{TOTAL_SUPPLY_DISPLAY} $BTX</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.1 }}
              className={`absolute -right-4 md:right-0 bottom-1/4 ${themeCard} px-4 py-3`}
            >
              <p className="text-t-dim text-xs">Network</p>
              <p className="text-t-heading font-bold">BNB Chain</p>
            </motion.div>
          </motion.div>

          {/* Right - Distribution List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="space-y-4">
              {tokenomicsData.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className={`group cursor-pointer ${hoveredIndex === index ? 'scale-[1.02]' : ''} transition-transform`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  data-testid={`tokenomics-item-${index}`}
                >
                  <div className={`relative bg-gradient-to-r from-t-panel to-t-panel-mid border border-t-border rounded-xl p-4 overflow-hidden transition-all ${
                    hoveredIndex === index ? 'border-[#00B4FF]/50 shadow-[0_0_20px_rgba(0,180,255,0.15)]' : 'border-[#2a2d35]'
                  }`}>
                    {/* Progress bar background */}
                    <motion.div 
                      className="absolute left-0 top-0 bottom-0 opacity-10"
                      style={{ backgroundColor: item.color }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${item.value}%` } : {}}
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                    />
                    
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Icon */}
                        <motion.div
                          className={`w-10 h-10 rounded-lg ${brandIconGradient} flex items-center justify-center text-t-on-accent shadow-[0_0_14px_rgba(0,180,255,0.3),0_0_8px_rgba(57,255,20,0.15)] group-hover:shadow-[0_0_18px_rgba(57,255,20,0.35)] transition-shadow`}
                          whileHover={{ scale: 1.1, rotate: 3 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                        >
                          <item.icon size={20} strokeWidth={2.25} />
                        </motion.div>
                        
                        {/* Info */}
                        <div>
                          <p className="text-t-heading font-semibold group-hover:text-t-green transition-colors">{item.name}</p>
                          <p className="text-t-dim text-xs">{item.description}</p>
                        </div>
                      </div>
                      
                      {/* Value */}
                      <div className="text-right">
                        <p className="text-t-green font-bold text-xl">{item.value}%</p>
                        <p className="text-t-dim text-xs">
                          {(TOTAL_SUPPLY * item.value / 100) / 1_000_000} Million
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Token Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className="relative bg-gradient-to-br from-t-panel via-t-panel-mid to-t-panel border border-t-blue/20 rounded-2xl overflow-hidden shadow-theme-card">
            {/* Background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,180,255,0.1),transparent_60%)]" />
            
            <div className="relative p-8 md:p-10">
              <h3 className="text-xl font-bold text-t-heading mb-6 text-center">Token Details</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {tokenDetails.map((detail, index) => (
                  <motion.div
                    key={detail.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                    className="text-center p-4 bg-t-card rounded-xl border border-t-border hover:border-t-blue/35 transition-colors shadow-theme-card"
                  >
                    <p className="text-t-dim text-xs uppercase tracking-wider mb-2">{detail.label}</p>
                    <p className={`font-bold ${detail.highlight ? 'text-t-green' : 'text-t-heading'}`}>
                      {detail.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tokenomics;

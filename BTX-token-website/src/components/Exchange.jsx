import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  ArrowRight, 
  BarChart2, 
  Shield, 
  Zap, 
  Wallet, 
  Users, 
  Globe,
  Rocket,
  CheckCircle,
} from 'lucide-react';

const LOGO_ICON_URL = '/images/bitxon-logo.png?v=2';

const exchangeFeatures = [
  {
    icon: BarChart2,
    title: 'Advanced Trading',
    description: 'Professional-grade charting with multiple order types and real-time data.',
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: 'Multi-layer protection with cold storage, 2FA, and insurance.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Sub-millisecond execution with our high-performance engine.',
  },
  {
    icon: Wallet,
    title: 'Secure Wallets',
    description: 'Enterprise infrastructure with multi-signature protection.',
  },
  {
    icon: Users,
    title: 'Referral Rewards',
    description: 'Earn passive income by growing the BITXON community.',
  },
  {
    icon: Globe,
    title: 'Global Access',
    description: '24/7 trading with multi-language and multi-currency support.',
  },
];

const holderBenefits = [
  'Priority beta access',
  'Reduced trading fees',
  'VIP customer support',
  'Exclusive airdrops',
  'Governance voting rights',
  'Early feature access',
];

export const Exchange = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="exchange"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden bg-black"
      data-testid="exchange-section"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00B4FF]/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#39FF14]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 relative z-10">
        
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-24">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              BITXON
              <span className="block text-[#39FF14]">Ecosystem</span>
            </h2>
            
            <p className="text-[#9A9B9F] text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
              A next-generation crypto ecosystem built for speed, security, and
              simplicity — powered by $BTX on BNB Chain.
            </p>

            {/* Key highlights */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { value: '100+', label: 'Trading Pairs' },
                { value: '<1ms', label: 'Execution' },
                { value: '24/7', label: 'Support' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <p className="text-2xl md:text-3xl font-bold text-[#39FF14]">{stat.value}</p>
                  <p className="text-[#6B6D75] text-xs uppercase tracking-wider mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] text-black font-bold px-8 py-4 rounded-xl shadow-[0_0_40px_rgba(0,180,255,0.3)] hover:shadow-[0_0_50px_rgba(0,180,255,0.5)] transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="exchange-cta-btn"
              >
                <Rocket size={20} />
                Buy $BTX
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            {/* Decorative rings */}
            <div className="absolute w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full border border-[#00B4FF]/10" />
            <div className="absolute w-[320px] h-[320px] md:w-[400px] md:h-[400px] rounded-full border border-[#00B4FF]/20" />
            <div className="absolute w-[240px] h-[240px] md:w-[300px] md:h-[300px] rounded-full border border-[#00B4FF]/30" />
            
            {/* Animated glow */}
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 80px 40px rgba(0,180,255,0.15)',
                  '0 0 120px 60px rgba(0,180,255,0.25)',
                  '0 0 80px 40px rgba(0,180,255,0.15)',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[180px] h-[180px] md:w-[220px] md:h-[220px] rounded-full bg-black"
            />

            {/* Center content */}
            <div className="relative z-10 text-center">
              <motion.img
                src={LOGO_ICON_URL}
                alt="BITXON Exchange"
                className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 drop-shadow-[0_0_30px_rgba(0,180,255,0.4)]"
                animate={{ rotateY: [0, 10, 0, -10, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Floating feature badges */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 right-0 md:right-10 bg-[#12141a] border border-[#2a2d35] rounded-xl px-4 py-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-[#39FF14]" />
                <span className="text-white text-sm font-medium">Secure</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-10 left-0 md:left-10 bg-[#12141a] border border-[#2a2d35] rounded-xl px-4 py-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Zap size={18} className="text-[#39FF14]" />
                <span className="text-white text-sm font-medium">Fast</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [-5, 10, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 -right-4 md:right-0 bg-[#12141a] border border-[#2a2d35] rounded-xl px-4 py-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Globe size={18} className="text-[#39FF14]" />
                <span className="text-white text-sm font-medium">Global</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-[#00B4FF] text-sm font-semibold tracking-widest uppercase">Platform Features</span>
            <h3 className="text-3xl md:text-4xl font-bold text-white mt-3">
              Built for Traders
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exchangeFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="group"
                data-testid={`exchange-feature-${index}`}
              >
                <div className="relative h-full bg-gradient-to-br from-[#12141a] to-[#15171c] border border-[#2a2d35] rounded-2xl p-6 overflow-hidden hover:border-[#00B4FF]/50 transition-all duration-500">
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00B4FF]/0 to-[#39FF14]/0 group-hover:from-[#00B4FF]/5 group-hover:to-transparent transition-all duration-500" />
                  
                  {/* Icon */}
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00B4FF]/20 to-[#39FF14]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon size={26} className="text-[#39FF14]" />
                  </div>
                  
                  {/* Content */}
                  <h4 className="relative text-lg font-bold text-white mb-2 group-hover:text-[#39FF14] transition-colors">
                    {feature.title}
                  </h4>
                  <p className="relative text-[#8A8B90] text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* $BTX Holder Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="relative bg-gradient-to-br from-[#12141a] via-[#15171c] to-[#12141a] border border-[#00B4FF]/30 rounded-3xl overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,180,255,0.15),transparent_60%)]" />
            
            <div className="relative p-8 md:p-12 lg:p-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left content */}
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#00B4FF]/10 border border-[#00B4FF]/30 px-4 py-2 rounded-full mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39FF14]" />
                    </span>
                    <span className="text-[#39FF14] text-sm font-medium">Exclusive for $BTX Holders</span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                    Early Supporters Get
                    <span className="text-[#39FF14]"> Premium Access</span>
                  </h3>
                  
                  <p className="text-[#8A8B90] text-lg mb-8 leading-relaxed">
                    $BTX holders unlock exclusive benefits that grow with your holdings —
                    including early access and premium rewards as the ecosystem expands.
                  </p>

                  <motion.button
                    type="button"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] text-black font-bold px-8 py-4 rounded-xl shadow-[0_0_30px_rgba(0,180,255,0.3)]"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Buy $BTX
                    <ArrowRight size={18} />
                  </motion.button>
                </div>

                {/* Right - Benefits list */}
                <div className="grid grid-cols-2 gap-4">
                  {holderBenefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                      className="flex items-center gap-3 bg-black/50 border border-[#2a2d35] rounded-xl px-4 py-4 hover:border-[#00B4FF]/30 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#00B4FF]/10 flex items-center justify-center flex-shrink-0">
                        <CheckCircle size={16} className="text-[#39FF14]" />
                      </div>
                      <span className="text-white text-sm font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Exchange;

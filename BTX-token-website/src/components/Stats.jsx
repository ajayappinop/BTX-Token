import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { TrendingUp, Users, BarChart3, DollarSign } from 'lucide-react';
import api from '@/services/api';
import { glowOrbBlue, glowOrbGreen, themeCard, themeCardHover } from '../lib/themeClasses';

const STATIC_STATS = [
  { label: 'Market Cap', value: '41.95 B', prefix: '$', suffix: '', icon: TrendingUp },
  { label: 'Total Holders', value: '2.55K', prefix: '', suffix: '+', icon: Users },
  { label: '24H Volume', value: '3.28 M', prefix: '$', suffix: '', icon: BarChart3 },
  { label: 'Current Price', value: '0.45', prefix: '$', suffix: '', icon: DollarSign },
];

const buildStats = (tokenData) => {
  if (!tokenData) return STATIC_STATS;

  return [
    { label: 'Market Cap', value: tokenData.market_cap || '41.95 B', prefix: '$', suffix: '', icon: TrendingUp },
    { label: 'Total Holders', value: tokenData.holders || '2.55K', prefix: '', suffix: '+', icon: Users },
    { label: '24H Volume', value: tokenData.volume_24h || '3.28 M', prefix: '$', suffix: '', icon: BarChart3 },
    { label: 'Current Price', value: tokenData.price || '0.45', prefix: '$', suffix: '', icon: DollarSign },
  ];
};

export const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [stats, setStats] = useState(STATIC_STATS);
  const [backendOnline, setBackendOnline] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api.getTokenStats()
      .then((data) => {
        if (!cancelled) {
          setStats(buildStats(data));
          setBackendOnline(true);
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  return (
    <section
      id="stats-section"
      ref={ref}
      className="relative py-14 md:py-20 overflow-hidden bg-t-section-alt"
      data-testid="stats-section"
    >
      <div className={`top-0 left-1/4 ${glowOrbBlue}`} />
      <div className={`bottom-0 right-1/4 ${glowOrbGreen}`} />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-t-blue/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-t-green/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 relative z-10">
        {backendOnline && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="flex justify-end items-center gap-1.5 text-[10px] text-t-muted mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-t-green animate-pulse" />
            Live data
          </motion.div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group ${themeCard} ${themeCardHover} p-5 md:p-6 text-center relative overflow-hidden`}
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-t-blue/5 via-transparent to-t-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-t-blue to-t-green scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div className="relative">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg brand-icon-gradient mb-3 mx-auto shadow-[0_0_12px_rgba(0,180,255,0.3)] group-hover:shadow-[0_0_16px_rgba(57,255,20,0.35)] transition-shadow">
                    <Icon size={16} className="text-t-on-accent" strokeWidth={2.25} />
                  </div>

                  <p className="text-t-muted text-[10px] md:text-xs font-semibold uppercase tracking-[0.18em] mb-2 group-hover:text-t-cyan transition-colors">
                    {stat.label}
                  </p>

                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-tight text-t-heading">
                    {stat.prefix && (
                      <span className="text-t-cyan">{stat.prefix}</span>
                    )}
                    {stat.value}
                    {stat.suffix && (
                      <span className="text-t-green">{stat.suffix}</span>
                    )}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;

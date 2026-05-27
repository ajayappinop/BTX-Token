import { useState, useEffect, useRef } from 'react';
import PageLink from '../components/PageLink';
import { motion } from 'framer-motion';
import {
  Search, Star, TrendingUp, TrendingDown, ArrowRight,
  BarChart2, RefreshCw, ArrowLeft,
} from 'lucide-react';
import { tradingApi } from '@/services/api';

import BrandWordmark from '../components/BrandWordmark';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../context/ThemeContext';

const LOGO_URL = '/images/bitxon-logo.png?v=2';

const COIN_ICONS = {
  BTX:   '/images/bitxon-logo.png?v=2',
  BTC:   'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
  ETH:   'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
  BNB:   'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png',
  SOL:   'https://assets.coingecko.com/coins/images/4128/small/solana.png',
  XRP:   'https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png',
  DOGE:  'https://assets.coingecko.com/coins/images/5/small/dogecoin.png',
  ADA:   'https://assets.coingecko.com/coins/images/975/small/cardano.png',
  MATIC: 'https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png',
};

const fmtPrice = (v, base) => {
  const n = parseFloat(v);
  if (base === 'BTC') return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  if (n >= 1)    return n.toFixed(4);
  return n.toFixed(6);
};

const fmtVol = v => {
  const n = parseFloat(v);
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return n.toFixed(2);
};

export default function MarketsPage() {
  const [markets,   setMarkets]   = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [search,    setSearch]    = useState('');
  const [category,  setCategory]  = useState('All');
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bitxon_favs') || '[]'); }
    catch { return []; }
  });
  const [sortKey,   setSortKey]   = useState('');
  const [sortDir,   setSortDir]   = useState(1);
  const timerRef = useRef(null);

  const load = () => {
    tradingApi.getMarkets()
      .then(data => { setMarkets(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    load();
    timerRef.current = setInterval(load, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const toggleFav = sym => {
    const next = favorites.includes(sym)
      ? favorites.filter(f => f !== sym)
      : [...favorites, sym];
    setFavorites(next);
    localStorage.setItem('bitxon_favs', JSON.stringify(next));
  };

  const handleSort = key => {
    if (sortKey === key) setSortDir(d => -d);
    else { setSortKey(key); setSortDir(1); }
  };

  const filtered = markets
    .filter(m => {
      if (category === 'Favorites') return favorites.includes(m.symbol);
      if (category === 'BTX')  return m.baseAsset === 'BTX' || m.symbol === 'BTXUSDT';
      return true;
    })
    .filter(m =>
      !search ||
      m.symbol?.toLowerCase().includes(search.toLowerCase()) ||
      m.baseAsset?.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (!sortKey) return 0;
      const va = parseFloat(a[sortKey] ?? 0);
      const vb = parseFloat(b[sortKey] ?? 0);
      return (va - vb) * sortDir;
    });

  const SortTh = ({ label, field }) => (
    <th
      className="px-4 py-3 text-left text-[11px] font-semibold text-[#4A4B50] uppercase tracking-wider cursor-pointer hover:text-[#8A8B90] select-none"
      onClick={() => handleSort(field)}
    >
      {label}
      {sortKey === field && <span className="ml-1">{sortDir > 0 ? '↑' : '↓'}</span>}
    </th>
  );

  return (
    <div className="min-h-screen theme-page transition-colors duration-300">
      {/* Top nav */}
      <header className="border-b border-t-border bg-t-elevated shadow-theme-nav">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <PageLink to="/" className="flex items-center gap-2">
              <img src={LOGO_URL} alt="BITXON" className="h-8 w-8 object-contain" />
              <BrandWordmark className="font-bold text-lg" />
            </PageLink>
            <nav className="hidden md:flex items-center gap-4 text-sm">
              <PageLink to="/markets" className="text-[#39FF14] font-semibold">Markets</PageLink>
              <PageLink to="/trade/BTXUSDT" className="text-[#8A8B90] hover:text-white transition-colors">Trade</PageLink>
              <PageLink to="/" className="text-[#8A8B90] hover:text-white transition-colors">Home</PageLink>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <PageLink to="/" className="flex items-center gap-2 text-sm text-[#8A8B90] hover:text-white transition-colors">
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Back to Home</span>
            </PageLink>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Page header */}
        <div className="mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 mb-2">
              <BarChart2 size={20} className="text-[#39FF14]" />
              <span className="text-[#39FF14] text-sm font-semibold uppercase tracking-wider">Live Markets</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Market Overview</h1>
            <p className="text-[#8A8B90] mt-2">
              Trade BTX and top crypto assets with real-time prices
            </p>
          </motion.div>
        </div>

        {/* Filters & search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex gap-2">
            {['All', 'Favorites', 'BTX'].map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  category === c
                    ? 'bg-[#00B4FF] text-black'
                    : 'bg-[#12141a] text-[#8A8B90] hover:text-white border border-[#2a2d35]'
                }`}
              >
                {c === 'Favorites' && <Star size={12} className="inline mr-1 mb-0.5" />}
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#12141a] border border-[#2a2d35] rounded-xl px-4 py-2">
              <Search size={16} className="text-[#4A4B50]" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search pairs…"
                className="bg-transparent text-sm text-white outline-none w-40 placeholder:text-[#4A4B50]"
              />
            </div>
            <button
              onClick={() => { setLoading(true); load(); }}
              className="p-2 rounded-xl bg-[#12141a] border border-[#2a2d35] text-[#8A8B90] hover:text-white transition-colors"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-[#0d0f14] border border-[#1e2028] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-[#1e2028]">
              <tr>
                <th className="px-4 py-3 w-8" />
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#4A4B50] uppercase tracking-wider">Pair</th>
                <SortTh label="Price"  field="price" />
                <SortTh label="24h %" field="priceChangePercent" />
                <SortTh label="24h High" field="highPrice" />
                <SortTh label="24h Low"  field="lowPrice"  />
                <SortTh label="Volume"   field="volume"    />
                <th className="px-4 py-3 text-right text-[11px] font-semibold text-[#4A4B50] uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="text-center py-16">
                    <div className="w-8 h-8 border-2 border-[#00B4FF] border-t-transparent rounded-full animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-16 text-[#4A4B50]">No pairs found</td>
                </tr>
              ) : (
                filtered.map((m, i) => {
                  const pct     = parseFloat(m.priceChangePercent || 0);
                  const isUp    = pct >= 0;
                  const isFav   = favorites.includes(m.symbol);
                  const base    = m.baseAsset || m.symbol.replace('USDT', '');
                  const icon    = COIN_ICONS[base];
                  const isBzx   = base === 'BTX';

                  return (
                    <motion.tr
                      key={m.symbol}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-[#1e2028]/50 hover:bg-white/[0.03] transition-colors group"
                    >
                      {/* Favorite */}
                      <td className="px-4 py-3">
                        <button onClick={() => toggleFav(m.symbol)}>
                          <Star
                            size={14}
                            className={isFav ? 'text-[#39FF14] fill-[#39FF14]' : 'text-[#2a2d35] group-hover:text-[#4A4B50]'}
                          />
                        </button>
                      </td>

                      {/* Pair */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {icon ? (
                            <img src={icon} alt={base} className="w-8 h-8 rounded-full object-cover" />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-[#00B4FF]/20 flex items-center justify-center text-[#39FF14] text-xs font-bold">
                              {base.slice(0, 2)}
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-white font-semibold">{base}</span>
                              <span className="text-[#4A4B50] text-xs">/USDT</span>
                              {isBzx && (
                                <span className="bg-[#00B4FF]/20 text-[#39FF14] text-[9px] px-1.5 py-0.5 rounded font-semibold">
                                  BITXON
                                </span>
                              )}
                            </div>
                            <span className="text-[#4A4B50] text-xs">{m.symbol}</span>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-3">
                        <span className="text-white font-mono font-semibold">
                          ${fmtPrice(m.price, base)}
                        </span>
                      </td>

                      {/* 24h % */}
                      <td className="px-4 py-3">
                        <span className={`flex items-center gap-1 font-semibold ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                          {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                          {isUp ? '+' : ''}{parseFloat(m.priceChangePercent || 0).toFixed(2)}%
                        </span>
                      </td>

                      {/* High */}
                      <td className="px-4 py-3 text-[#8A8B90] font-mono text-sm">
                        ${fmtPrice(m.highPrice, base)}
                      </td>

                      {/* Low */}
                      <td className="px-4 py-3 text-[#8A8B90] font-mono text-sm">
                        ${fmtPrice(m.lowPrice, base)}
                      </td>

                      {/* Volume */}
                      <td className="px-4 py-3 text-[#8A8B90] text-sm">
                        {fmtVol(m.volume)}
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => window.location.assign(`/trade/${m.symbol}`)}
                          className="inline-flex items-center gap-1 bg-[#00B4FF]/10 hover:bg-[#00B4FF]/30 text-[#39FF14] border border-[#00B4FF]/30 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Trade
                          <ArrowRight size={12} />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <p className="text-[#4A4B50] text-xs mt-4 text-center">
          Prices update every 5 seconds. BTX data from BITXON backend · Other pairs from Binance public API.
        </p>
      </main>
    </div>
  );
}

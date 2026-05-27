import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import PageLink from '../components/PageLink';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown, TrendingUp, TrendingDown, BarChart2,
  ArrowLeft, Globe,
} from 'lucide-react';
import { tradingApi } from '@/services/api';
import TradingChart  from '@/components/trading/TradingChart';
import OrderBook     from '@/components/trading/OrderBook';
import TradeForm     from '@/components/trading/TradeForm';
import RecentTrades  from '@/components/trading/RecentTrades';
import OpenOrders    from '@/components/trading/OpenOrders';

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

const QUICK_PAIRS = ['BTXUSDT', 'BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT'];

const fmtPrice = (v, base) => {
  const n = parseFloat(v);
  if (!n) return '—';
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

function StatItem({ label, value, sub }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-[#4A4B50] uppercase tracking-wider">{label}</span>
      <span className="text-sm text-white font-mono">{value}</span>
      {sub && <span className="text-[10px] text-[#4A4B50]">{sub}</span>}
    </div>
  );
}

export default function TradePage() {
  const { symbol: routeSymbol } = useParams();

  const [symbol,    setSymbol]    = useState((routeSymbol || 'BTXUSDT').toUpperCase());
  const [ticker,    setTicker]    = useState(null);
  const [orders,    setOrders]    = useState([]);
  const [pairOpen,  setPairOpen]  = useState(false);
  const [formPrice, setFormPrice] = useState('');
  const tickerTimer = useRef(null);

  const base  = symbol.replace('USDT', '');
  const icon  = COIN_ICONS[base];

  const loadTicker = useCallback(() => {
    tradingApi.getTicker(symbol)
      .then(setTicker)
      .catch(console.error);
  }, [symbol]);

  useEffect(() => {
    setTicker(null);
    loadTicker();
    tickerTimer.current = setInterval(loadTicker, 2000);
    return () => clearInterval(tickerTimer.current);
  }, [symbol, loadTicker]);

  const switchPair = sym => {
    const next = sym.toUpperCase();
    if (next === symbol) {
      setPairOpen(false);
      return;
    }
    window.location.assign(`/trade/${next}`);
  };

  const handleOrderPlaced = order => {
    setOrders(prev => [order, ...prev]);
  };

  const handleCancelOrder = id => {
    setOrders(prev =>
      prev.map(o => o.id === id ? { ...o, status: 'cancelled' } : o),
    );
  };

  const handleOrderBookPrice = useCallback(p => {
    setFormPrice(p);
  }, []);

  const pct    = parseFloat(ticker?.priceChangePercent ?? 0);
  const isUp   = pct >= 0;
  const price  = ticker?.price ?? '—';

  return (
    <div className="h-screen flex flex-col theme-page overflow-hidden transition-colors duration-300">

      {/* ── Top Navigation ───────────────────────────────────────────────── */}
      <header className="flex items-center gap-3 px-3 py-1.5 border-b border-t-border flex-shrink-0 bg-t-elevated shadow-theme-nav">
        {/* Logo */}
        <PageLink to="/" className="flex items-center gap-2 flex-shrink-0">
          <img src={LOGO_URL} alt="BITXON" className="h-7 w-7 object-contain" />
          <BrandWordmark className="font-bold text-base hidden sm:block" />
        </PageLink>

        <div className="w-px h-6 bg-[#2a2d35] flex-shrink-0" />

        {/* Pair selector */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setPairOpen(v => !v)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12141a] border border-[#2a2d35] hover:border-[#00B4FF]/50 transition-colors"
          >
            {icon && <img src={icon} alt={base} className="w-5 h-5 rounded-full" />}
            <span className="text-white font-semibold text-sm">{base}</span>
            <span className="text-[#4A4B50] text-sm">/USDT</span>
            <ChevronDown size={14} className="text-[#4A4B50]" />
          </button>

          <AnimatePresence>
            {pairOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute top-full left-0 mt-1 w-52 bg-[#12141a] border border-[#2a2d35] rounded-xl shadow-xl z-50 py-1 overflow-hidden"
              >
                {QUICK_PAIRS.map(p => {
                  const b = p.replace('USDT', '');
                  return (
                    <button
                      key={p}
                      onClick={() => switchPair(p)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-[#1e2028] transition-colors ${
                        p === symbol ? 'text-[#39FF14]' : 'text-[#D5D5D0]'
                      }`}
                    >
                      {COIN_ICONS[b] && <img src={COIN_ICONS[b]} alt={b} className="w-5 h-5 rounded-full" />}
                      <span className="font-semibold">{b}</span>
                      <span className="text-[#4A4B50]">/USDT</span>
                      {p === symbol && <span className="ml-auto text-[10px] bg-[#00B4FF]/20 text-[#39FF14] px-1.5 py-0.5 rounded">Active</span>}
                    </button>
                  );
                })}
                <div className="border-t border-[#2a2d35] mt-1 pt-1">
                  <PageLink
                    to="/markets"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-[#8A8B90] hover:text-white hover:bg-[#1e2028] transition-colors"
                    onClick={() => setPairOpen(false)}
                  >
                    <Globe size={14} />
                    All markets
                  </PageLink>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Price + 24h stats */}
        <div className="flex items-center gap-4 flex-1 overflow-x-auto scrollbar-hide min-w-0">
          {ticker ? (
            <>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-lg font-bold font-mono ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                  ${fmtPrice(price, base)}
                </span>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                  {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {isUp ? '+' : ''}{pct.toFixed(2)}%
                </span>
              </div>

              <div className="hidden lg:flex items-center gap-6">
                <StatItem label="24h High" value={`$${fmtPrice(ticker.highPrice, base)}`} />
                <StatItem label="24h Low"  value={`$${fmtPrice(ticker.lowPrice,  base)}`} />
                <StatItem label="24h Vol"  value={fmtVol(ticker.volume)} sub={base} />
                <StatItem label="24h Val"  value={fmtVol(ticker.quoteVolume)} sub="USDT" />
              </div>
            </>
          ) : (
            <div className="h-5 w-32 bg-[#1e2028] rounded animate-pulse" />
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <ThemeToggle className="!w-8 !h-8" />
          <PageLink to="/markets" className="hidden sm:flex items-center gap-1 text-xs text-[#8A8B90] hover:text-white transition-colors px-2">
            <BarChart2 size={14} />
            Markets
          </PageLink>
          <PageLink to="/" className="hidden sm:flex items-center gap-1 text-xs text-[#8A8B90] hover:text-white transition-colors">
            <ArrowLeft size={14} />
            Home
          </PageLink>
        </div>
      </header>

      {/* ── Main trading area ─────────────────────────────────────────────── */}
      {/* Layout: [OrderBook | Chart + Form] [RecentTrades] */}
      <div className="flex-1 min-h-0 flex overflow-hidden">

        {/* Left: Order Book */}
        <div className="w-[220px] xl:w-[260px] border-r border-[#1e2028] flex-shrink-0 flex flex-col overflow-hidden hidden md:flex min-h-0">
          <OrderBook
            symbol={symbol}
            baseAsset={base}
            lastPrice={ticker?.price}
            changePct={ticker != null ? parseFloat(ticker.priceChangePercent) : null}
            onPriceClick={handleOrderBookPrice}
          />
        </div>

        {/* Center: Chart + Form */}
        <div className="flex-1 min-w-0 min-h-0 flex flex-col">
          <div className="flex-[3] min-h-0 border-b border-[#1e2028]">
            <TradingChart symbol={symbol} />
          </div>

          <div className="flex-[2] min-h-0 md:hidden border-t border-[#1e2028]">
            <TradeForm
              symbol={symbol}
              currentPrice={fmtPrice(price, base)}
              onOrderPlaced={handleOrderPlaced}
            />
          </div>
        </div>

        {/* Right: Trade Form (desktop) + Recent Trades */}
        <div className="hidden md:flex w-[360px] xl:w-[380px] shrink-0 flex-col min-h-0 border-l border-[#1e2028]">
          <div className="flex-[3] min-h-0 flex flex-col border-b border-[#1e2028]">
            <TradeForm
              symbol={symbol}
              currentPrice={formPrice || fmtPrice(price, base)}
              onOrderPlaced={handleOrderPlaced}
            />
          </div>

          <div className="flex-[2] min-h-0 min-h-[140px]">
            <RecentTrades symbol={symbol} />
          </div>
        </div>
      </div>

      {/* Open orders — shorter strip so chart / book / trade use more vertical space */}
      <div className="flex-shrink-0 h-[100px] min-h-[100px] border-t border-[#1e2028] bg-[#0d0f14]">
        <OpenOrders
          orders={orders}
          onCancel={handleCancelOrder}
        />
      </div>
    </div>
  );
}

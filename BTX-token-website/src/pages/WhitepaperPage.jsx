import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import PageLink from '../components/PageLink';
import html2pdf from 'html2pdf.js';
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  Target,
  Lightbulb,
  Shield,
  Coins,
  Building,
  Map,
  Users,
  Lock,
  Scale,
  ChevronRight,
  CheckCircle,
  Globe,
  Zap,
  TrendingUp,
  BarChart3,
  Rocket,
  Loader2
} from 'lucide-react';
import BrandWordmark from '../components/BrandWordmark';
import ThemeToggle from '../components/ThemeToggle';
import { toast } from 'sonner';

const LOGO_ICON_URL = '/images/bitxon-logo.png?v=2';

const waitForLayout = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });

const waitForImages = (root) => {
  const images = Array.from(root.querySelectorAll('img'));
  if (images.length === 0) return Promise.resolve();

  return Promise.all(
    images.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          if (img.complete && img.naturalWidth === 0) {
            img.style.display = 'none';
            resolve();
            return;
          }
          const done = () => resolve();
          img.onload = done;
          img.onerror = () => {
            img.style.display = 'none';
            done();
          };
        }),
    ),
  );
};

const wpSectionCard =
  'bg-t-card border border-t-border rounded-2xl p-8 md:p-10 shadow-theme-card transition-colors duration-300';
const wpSectionCardAccent =
  'bg-t-card border border-t-blue/30 rounded-2xl p-8 md:p-10 shadow-theme-card transition-colors duration-300';
const wpInnerCard =
  'bg-gradient-to-br from-t-panel via-t-panel-mid to-t-panel-alt border border-t-blue/20 rounded-xl shadow-sm transition-colors duration-300';
const wpSidebarCard =
  'bg-t-card border border-t-border rounded-2xl p-6 shadow-theme-card transition-colors duration-300';

// Section wrapper component
const Section = ({ children, className = '', id = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

// Table of Contents
const tableOfContents = [
  { id: 'executive-summary', title: '1. Executive Summary', icon: FileText },
  { id: 'vision-mission', title: '2. Vision & Mission', icon: Target },
  { id: 'problem', title: '3. Problem Statement', icon: Lightbulb },
  { id: 'solution', title: '4. The BITXON Solution', icon: Rocket },
  { id: 'tokenomics', title: '5. Tokenomics', icon: Coins },
  { id: 'utility', title: '6. Token Utility', icon: Zap },
  { id: 'exchange', title: '7. BITXON Exchange', icon: Building },
  { id: 'roadmap', title: '8. Roadmap', icon: Map },
  { id: 'security', title: '9. Security & Compliance', icon: Shield },
  { id: 'governance', title: '10. Governance', icon: Users },
  { id: 'conclusion', title: '11. Conclusion', icon: CheckCircle },
  { id: 'disclaimer', title: '12. Legal Disclaimer', icon: Scale },
];

// Tokenomics data
const tokenomicsAllocation = [
  { name: 'Liquidity Pool', percentage: 40, tokens: '40 Million', description: 'Locked liquidity ensuring stable trading and price support', color: '#00B4FF' },
  { name: 'Marketing', percentage: 15, tokens: '15 Million', description: 'Global marketing campaigns, influencer partnerships, and brand awareness', color: '#39FF14' },
  { name: 'Development', percentage: 15, tokens: '15 Million', description: 'Platform development, exchange building, and technical infrastructure', color: '#D5D5D0' },
  { name: 'Ecosystem Rewards', percentage: 15, tokens: '15 Million', description: 'Staking rewards, community incentives, and holder benefits', color: '#B8956E' },
  { name: 'Team & Reserve', percentage: 10, tokens: '10 Million', description: 'Team allocation with 2-year vesting schedule', color: '#6B5B35' },
  { name: 'Partnerships', percentage: 5, tokens: '5 Million', description: 'Strategic partnerships and ecosystem collaborations', color: '#8A8B90' },
];

// Roadmap phases
const roadmapPhases = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    period: 'Q4 2025 - Q1 2026',
    status: 'completed',
    items: ['Token smart contract development', 'Security audit completion', 'Website and branding launch', 'Community building initiation', 'Initial marketing campaigns']
  },
  {
    phase: 'Phase 2',
    title: 'Launch & Growth',
    period: 'Q1 2026 - Q2 2026',
    status: 'active',
    items: ['PancakeSwap DEX listing', 'CoinGecko & CMC listings', 'Influencer partnerships', 'Community expansion', 'Exchange development begins']
  },
  {
    phase: 'Phase 3',
    title: 'Ecosystem Expansion',
    period: 'Q2 2026 - Q3 2026',
    status: 'upcoming',
    items: ['Staking platform launch', 'Strategic partnerships', 'Mobile app development', 'Cross-chain bridge research', 'Exchange beta testing']
  },
  {
    phase: 'Phase 4',
    title: 'Exchange Launch',
    period: 'Q3 2026 - Q4 2026',
    status: 'upcoming',
    items: ['BITXON Exchange beta launch', 'KYC/AML integration', 'Fiat on/off ramp partnerships', 'Advanced trading features', 'Institutional onboarding']
  },
  {
    phase: 'Phase 5',
    title: 'Global Expansion',
    period: '2027 and Beyond',
    status: 'upcoming',
    items: ['Full exchange launch', 'Multi-region expansion', 'Derivatives trading', 'DAO governance transition', 'Continuous innovation']
  },
];

const roadmapPhaseTagStyles = {
  completed:
    'bg-gradient-to-r from-[#00E5FF] to-[#39FF14] text-black shadow-[0_0_16px_rgba(57,255,20,0.45)]',
  active:
    'bg-gradient-to-r from-[#00B4FF] via-[#00E5FF] to-[#39FF14] text-black ring-2 ring-[#39FF14] shadow-[0_0_20px_rgba(0,229,255,0.5),0_0_24px_rgba(57,255,20,0.4)]',
  upcoming:
    'bg-[#00B4FF]/25 text-[#39FF14] border border-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.4)]',
};

export const WhitepaperPage = () => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);

    const container = document.createElement('div');
    container.setAttribute('aria-hidden', 'true');
    container.innerHTML = buildPrintableHTML();
    /** html2canvas often renders invisible (opacity 0 / z-index -1) output as blank */
    container.style.cssText = [
      'box-sizing:border-box',
      'position:absolute',
      'left:-12000px',
      'top:0',
      'width:794px',
      'max-width:794px',
      'opacity:1',
      'visibility:visible',
      'pointer-events:none',
      'overflow:visible',
      'background:#050810',
      'color:#ffffff',
      '-webkit-print-color-adjust:exact',
      'print-color-adjust:exact',
    ].join(';');
    document.body.appendChild(container);

    const opt = {
      margin: [8, 8, 8, 8],
      filename: 'BITXON_Whitepaper_v1.0.pdf',
      image: { type: 'jpeg', quality: 0.92 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: process.env.NODE_ENV === 'development',
        backgroundColor: '#050810',
        scrollX: 0,
        scrollY: 0,
        windowWidth: 794,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
      pagebreak: {
        mode: ['css', 'legacy'],
        before: '.pdf-page-break',
        avoid: '.no-break',
      },
    };

    try {
      if (document.fonts?.ready) await document.fonts.ready;
      await waitForLayout();
      await waitForImages(container);

      /** Small delay ensures layout + paint commit before rasterization */
      await new Promise((r) => setTimeout(r, 100));

      const source = container.firstElementChild ?? container;
      await html2pdf().set(opt).from(source).save();
      toast.success('Whitepaper PDF downloaded successfully.');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Could not generate the PDF. Please try again.');
    } finally {
      if (document.body.contains(container)) {
        document.body.removeChild(container);
      }
      setIsGeneratingPDF(false);
    }
  };

  const buildPrintableHTML = () => {
    const bg = '#050810';
    const cardBg = '#12141a';
    const border = '#2a2d35';
    const gold = '#00B4FF';
    const lightGold = '#39FF14';
    const textPrimary = '#ffffff';
    const textBody = '#D5D5D0';
    const textMuted = '#8A8B90';
    const textDim = '#6B6D75';
    const pad = 'padding:28px 32px;';

    const sectionCard = (content) =>
      `<div style="background:${cardBg};border:1px solid ${border};border-radius:16px;${pad}margin:0;page-break-inside:auto;">${content}</div>`;
    const sectionPage = (content) =>
      `<div class="pdf-page-break" style="page-break-before:always;break-before:page;background:${bg};padding:18px 32px 14px 32px;box-sizing:border-box;">${sectionCard(content)}</div>`;

    const sectionHeader = (num, title) =>
      `<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
        <div style="width:36px;height:36px;border-radius:10px;background:${gold};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <span style="color:${bg};font-weight:800;font-size:14px;">${num}</span>
        </div>
        <h2 style="font-size:20px;font-weight:700;color:${textPrimary};margin:0;">${title}</h2>
      </div>`;

    const para = (text) =>
      `<p style="font-size:11px;line-height:1.75;color:${textBody};margin:0 0 10px 0;">${text}</p>`;

    const subHeading = (text) =>
      `<h3 style="font-size:13px;font-weight:600;color:${lightGold};margin:14px 0 8px 0;">${text}</h3>`;

    const bulletItem = (text) =>
      `<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:6px;">
        <span style="color:${lightGold};font-size:12px;margin-top:2px;flex-shrink:0;">&#10003;</span>
        <span style="font-size:11px;line-height:1.6;color:${textBody};">${text}</span>
      </div>`;

    const statBox = (label, value, sub) =>
      `<div style="flex:1;text-align:center;background:${bg};border:1px solid ${border};border-radius:10px;padding:12px 8px;">
        <div style="font-size:8px;color:${textDim};text-transform:uppercase;letter-spacing:1.5px;">${label}</div>
        <div style="font-size:16px;font-weight:700;color:${lightGold};margin:4px 0 2px 0;">${value}</div>
        ${sub ? `<div style="font-size:8px;color:${textMuted};">${sub}</div>` : ''}
      </div>`;

    const numberedItem = (num, title, desc) =>
      `<div class="no-break" style="display:flex;gap:12px;background:${bg};border:1px solid ${border};border-radius:10px;padding:12px 14px;margin-bottom:6px;">
        <div style="width:28px;height:28px;border-radius:8px;background:rgba(235,80,80,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <span style="color:#e05050;font-weight:700;font-size:12px;">${num}</span>
        </div>
        <div>
          <div style="font-size:12px;font-weight:600;color:${textPrimary};margin-bottom:2px;">${title}</div>
          <div style="font-size:10px;color:${textMuted};line-height:1.5;">${desc}</div>
        </div>
      </div>`;

    const featureBox = (title, desc) =>
      `<div class="no-break" style="background:${bg};border:1px solid ${border};border-radius:10px;padding:14px;margin-bottom:6px;">
        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="color:${lightGold};font-size:14px;margin-top:1px;flex-shrink:0;">&#10003;</span>
          <div>
            <div style="font-size:12px;font-weight:600;color:${textPrimary};margin-bottom:3px;">${title}</div>
            <div style="font-size:10px;color:${textMuted};line-height:1.5;">${desc}</div>
          </div>
        </div>
      </div>`;

    return `
      <div style="font-family:Helvetica,Arial,sans-serif;color:${textPrimary};background:${bg};padding:0;width:100%;max-width:794px;box-sizing:border-box;-webkit-font-smoothing:antialiased;">

        <!-- ===== COVER PAGE ===== -->
        <div style="text-align:center;padding:60px 32px 40px 32px;">
          <img src="${LOGO_ICON_URL}" alt="" style="width:80px;height:80px;object-fit:contain;margin:0 auto 20px;display:block;" />
          <div style="font-size:42px;font-weight:800;letter-spacing:3px;margin-bottom:6px;">
            <span style="color:${textPrimary};">BITXON</span>
          </div>
          <div style="font-size:24px;font-weight:300;color:${textBody};margin-bottom:8px;">Whitepaper</div>
          <div style="font-size:12px;color:${lightGold};font-weight:600;margin-bottom:6px;">Version 1.0 &nbsp;|&nbsp; March 2026</div>
          <p style="font-size:11px;color:${textMuted};max-width:460px;margin:12px auto 0 auto;line-height:1.7;">
            The comprehensive guide to the BITXON ecosystem, tokenomics, and our vision for building the next generation of cryptocurrency infrastructure.
          </p>

          <div style="display:flex;gap:10px;justify-content:center;margin:28px auto 0 auto;max-width:440px;">
            ${statBox('Total Supply', '100 Million', '$BTX Tokens')}
            ${statBox('Network', 'BNB Chain', 'BEP-20 Standard')}
            ${statBox('Launch', 'Q1 2026', 'PancakeSwap')}
          </div>
        </div>

        <!-- ===== TABLE OF CONTENTS ===== -->
        <div style="padding:0 32px 20px 32px;">
          ${sectionCard(`
            <h3 style="font-size:14px;font-weight:700;color:${textPrimary};margin:0 0 12px 0;display:flex;align-items:center;gap:8px;">
              <span style="color:${lightGold};">&#9776;</span> Table of Contents
            </h3>
            ${tableOfContents.map(
              (item) =>
                `<div style="font-size:11px;color:${textMuted};padding:5px 0;border-bottom:1px solid ${border};">${item.title}</div>`
            ).join('')}
          `)}
        </div>

        <!-- ===== SECTIONS ===== -->
        <div style="padding:0;margin:0;">

          <!-- 1. Executive Summary -->
          ${sectionPage(`
            ${sectionHeader('1', 'Executive Summary')}
            ${para(`BITXON ($BTX) represents a paradigm shift in the cryptocurrency ecosystem, serving as the foundational utility token for an ambitious project that seamlessly bridges decentralized and centralized finance. Built on the BNB Smart Chain (BEP-20), BITXON is engineered to create a comprehensive crypto ecosystem centered around our flagship product: <strong style="color:${lightGold}">BITXON Exchange</strong>.`)}
            ${para('Unlike countless tokens that rely solely on speculation and hype, BITXON is designed with tangible utility at its core. Every token serves a purpose within our expanding ecosystem, from trading fee discounts to governance participation, staking rewards to exclusive access privileges.')}
            <div style="display:flex;gap:8px;margin-top:14px;">
              ${statBox('Total Supply', '100 Million', '$BTX Tokens')}
              ${statBox('Network', 'BNB Chain', 'BEP-20 Standard')}
              ${statBox('Launch', 'Q1 2026', 'PancakeSwap')}
            </div>
          `)}

          <!-- 2. Vision & Mission -->
          ${sectionPage(`
            ${sectionHeader('2', 'Vision & Mission')}
            ${subHeading('Our Vision')}
            ${para('To become a leading force in the cryptocurrency industry by providing accessible, secure, and innovative trading solutions that empower individuals worldwide to participate in the global digital economy. We envision a future where the barriers between traditional finance and cryptocurrency are eliminated, creating seamless opportunities for wealth creation and financial freedom.')}
            ${subHeading('Our Mission')}
            ${para('To build a comprehensive crypto ecosystem that combines the benefits of decentralized finance (DeFi) with the efficiency and user experience of centralized exchanges:')}
            ${bulletItem('Democratizing access to advanced trading infrastructure')}
            ${bulletItem('Providing institutional-grade security for all users')}
            ${bulletItem('Creating sustainable value for token holders')}
            ${bulletItem('Fostering a transparent and community-driven ecosystem')}
            ${bulletItem('Continuously innovating to stay ahead of market demands')}
            ${subHeading('Core Values')}
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${[
                ['Security First', 'Enterprise-grade protection for all assets and transactions'],
                ['Community Driven', 'Decisions guided by community feedback and governance'],
                ['Innovation', 'Continuous adoption of cutting-edge technology'],
                ['Transparency', 'Open communication and clear documentation'],
              ].map(([t, d]) =>
                `<div style="flex:1;min-width:45%;background:${bg};border:1px solid ${border};border-radius:10px;padding:10px 12px;">
                  <div style="font-size:11px;font-weight:600;color:${textPrimary};margin-bottom:2px;">${t}</div>
                  <div style="font-size:10px;color:${textMuted};line-height:1.4;">${d}</div>
                </div>`
              ).join('')}
            </div>
          `)}

          <!-- 3. Problem Statement -->
          ${sectionPage(`
            ${sectionHeader('3', 'Problem Statement')}
            ${para('The cryptocurrency market, despite its tremendous growth, continues to face significant challenges that hinder mainstream adoption:')}
            ${numberedItem('1', 'Fragmented Ecosystem', 'Users must navigate multiple platforms for trading, staking, and DeFi activities, leading to poor user experience and increased security risks.')}
            ${numberedItem('2', 'Lack of Real Utility', 'The market is flooded with tokens that offer little to no real-world utility, relying solely on speculation and hype for value.')}
            ${numberedItem('3', 'Security Concerns', 'Exchange hacks, rug pulls, and smart contract vulnerabilities have eroded trust in the cryptocurrency space.')}
            ${numberedItem('4', 'Complex User Experience', 'Many platforms are designed for experienced traders, creating barriers for newcomers seeking to enter the market.')}
            ${numberedItem('5', 'Limited Integration', 'The gap between DeFi and CeFi creates inefficiencies and missed opportunities for users and projects alike.')}
          `)}

          <!-- 4. The BITXON Solution -->
          ${sectionPage(`
            ${sectionHeader('4', 'The BITXON Solution')}
            ${para('BITXON addresses these challenges by building a unified ecosystem that combines the best aspects of decentralized and centralized finance. Our solution is built on four foundational pillars:')}
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${[
                ['BITXON Token ($BTX)', 'The native utility token powering all ecosystem transactions, governance, and rewards. Built on BNB Chain for speed and efficiency.'],
                ['BITXON Exchange', 'A next-generation centralized exchange offering spot trading, advanced charting, and institutional-grade security.'],
                ['Staking & Rewards', 'Comprehensive staking programs allowing holders to earn passive income while supporting network security.'],
                ['Global Ecosystem', 'Cross-chain integration, launchpad access, and partnerships creating a comprehensive crypto ecosystem.'],
              ].map(([t, d]) =>
                `<div style="flex:1;min-width:45%;background:${bg};border:1px solid ${border};border-radius:10px;padding:14px;">
                  <div style="font-size:12px;font-weight:600;color:${textPrimary};margin-bottom:4px;">${t}</div>
                  <div style="font-size:10px;color:${textMuted};line-height:1.5;">${d}</div>
                </div>`
              ).join('')}
            </div>
          `)}

          <!-- 5. Tokenomics -->
          ${sectionPage(`
            ${sectionHeader('5', 'Tokenomics')}
            <div style="display:flex;gap:8px;margin-bottom:16px;">
              ${statBox('Token Name', 'BITXON', '')}
              ${statBox('Symbol', '$BTX', '')}
              ${statBox('Total Supply', '100 Million', '')}
              ${statBox('Network', 'BNB Chain', 'BEP-20')}
            </div>
            ${subHeading('Token Allocation')}
            ${tokenomicsAllocation.map(
              (item) =>
                `<div class="no-break" style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;margin-bottom:5px;background:${bg};border:1px solid ${border};border-radius:10px;position:relative;overflow:hidden;">
                  <div style="position:absolute;left:0;top:0;bottom:0;width:${item.percentage}%;background:${item.color};opacity:0.08;"></div>
                  <div style="position:relative;display:flex;align-items:center;gap:10px;">
                    <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${item.color};flex-shrink:0;"></span>
                    <div>
                      <span style="font-size:11px;font-weight:600;color:${textPrimary};">${item.name}</span>
                      <span style="font-size:9px;color:${textDim};margin-left:6px;">${item.description}</span>
                    </div>
                  </div>
                  <div style="position:relative;text-align:right;white-space:nowrap;">
                    <span style="font-size:13px;font-weight:700;color:${lightGold};">${item.percentage}%</span>
                    <span style="font-size:9px;color:${textDim};margin-left:6px;">${item.tokens} BTX</span>
                  </div>
                </div>`
            ).join('')}
          `)}

          <!-- 6. Token Utility -->
          ${sectionPage(`
            ${sectionHeader('6', 'Token Utility')}
            ${para('$BTX is designed to be the cornerstone of the BITXON ecosystem, providing multiple use cases that create sustainable demand and value for token holders:')}
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${[
                ['Trading Fee Discounts', 'Hold $BTX to unlock tiered discounts on trading fees across BITXON Exchange, with up to 50% reduction for top-tier holders.'],
                ['VIP Membership', 'Access exclusive VIP tiers with premium benefits including priority support, early feature access, and exclusive trading pairs.'],
                ['Staking Rewards', 'Earn passive income by staking your $BTX tokens in our secure staking pools with competitive APY rates.'],
                ['Governance Rights', 'Participate in key decisions shaping the future of the BITXON ecosystem through our decentralized governance system.'],
                ['Launchpad Access', 'Get exclusive early access to vetted token launches and IDO opportunities on the BITXON Launchpad.'],
                ['Referral Rewards', 'Earn $BTX rewards for every successful referral to our ecosystem, creating additional passive income streams.'],
              ].map(([t, d]) => featureBox(t, d)).join('')}
            </div>
          `)}

          <!-- 7. BITXON Exchange -->
          ${sectionPage(`
            ${sectionHeader('7', 'BITXON Exchange')}
            ${para('BITXON Exchange is our flagship product — a next-generation centralized cryptocurrency exchange designed for both beginners and professional traders. Our exchange combines institutional-grade security with an intuitive user interface.')}
            <div style="background:rgba(0,180,255,0.1);border:1px solid rgba(0,180,255,0.3);border-radius:10px;padding:10px 14px;margin:10px 0 14px 0;">
              <span style="font-size:12px;font-weight:600;color:${lightGold};">Expected Launch: Q2-Q3 2026 (Beta)</span>
            </div>
            ${subHeading('Key Features')}
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${[
                ['Spot Trading', 'Advanced spot trading with real-time charts, multiple order types, and deep liquidity'],
                ['Security', 'Multi-layer security with cold storage, 2FA, and comprehensive insurance coverage'],
                ['Fast Execution', 'High-performance matching engine with sub-millisecond order execution'],
                ['Secure Wallets', 'Enterprise wallet infrastructure with multi-signature protection'],
                ['Mobile Apps', 'Native iOS and Android apps for trading on the go'],
                ['Fiat Support', 'Multiple fiat on/off ramps for easy deposits and withdrawals'],
              ].map(([t, d]) =>
                `<div style="flex:1;min-width:30%;background:${bg};border:1px solid ${border};border-radius:10px;padding:12px;">
                  <div style="font-size:11px;font-weight:600;color:${textPrimary};margin-bottom:3px;">${t}</div>
                  <div style="font-size:10px;color:${textMuted};line-height:1.4;">${d}</div>
                </div>`
              ).join('')}
            </div>
          `)}

          <!-- 8. Roadmap -->
          ${sectionPage(`
            ${sectionHeader('8', 'Roadmap')}
            ${roadmapPhases.map(
              (phase) =>
                `<div class="no-break" style="background:${bg};border:1px solid ${phase.status === 'active' ? `${lightGold}80` : border};border-radius:10px;padding:12px 14px;margin-bottom:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="display:inline-block;background:${phase.status === 'completed' ? 'rgba(40,167,69,0.15)' : phase.status === 'active' ? 'rgba(57,255,20,0.15)' : 'rgba(74,75,80,0.2)'};color:${phase.status === 'completed' ? '#28a745' : phase.status === 'active' ? lightGold : textMuted};font-size:10px;font-weight:600;padding:3px 10px;border-radius:10px;">${phase.phase}</span>
                      <span style="font-size:12px;font-weight:600;color:${textPrimary};">${phase.title}</span>
                    </div>
                    <span style="font-size:10px;color:${textDim};">${phase.period}</span>
                  </div>
                  ${phase.items.map(
                    (it) =>
                      `<div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;padding-left:4px;">
                        <span style="color:${gold};font-size:10px;">&#9656;</span>
                        <span style="font-size:10px;color:${textMuted};">${it}</span>
                      </div>`
                  ).join('')}
                </div>`
            ).join('')}
          `)}

          <!-- 9. Security & Compliance -->
          ${sectionPage(`
            ${sectionHeader('9', 'Security & Compliance')}
            ${para('Security is the foundation of everything we build. BITXON implements multiple layers of protection to ensure the safety of user assets and data.')}
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${[
                ['Smart Contract Audits', 'All smart contracts undergo rigorous security audits by leading blockchain security firms'],
                ['Cold Storage', '95% of all assets stored in air-gapped cold storage with multi-signature protection'],
                ['KYC/AML Compliance', 'Full regulatory compliance with Know Your Customer and Anti-Money Laundering requirements'],
                ['Insurance Coverage', 'Comprehensive insurance coverage protecting user assets against security breaches'],
                ['Penetration Testing', 'Regular penetration testing and security assessments by external experts'],
                ['24/7 Monitoring', 'Real-time threat detection and response systems operating around the clock'],
              ].map(([t, d]) =>
                `<div style="flex:1;min-width:45%;display:flex;gap:10px;background:${bg};border:1px solid ${border};border-radius:10px;padding:12px;">
                  <span style="color:${lightGold};font-size:14px;flex-shrink:0;">&#9670;</span>
                  <div>
                    <div style="font-size:11px;font-weight:600;color:${textPrimary};margin-bottom:2px;">${t}</div>
                    <div style="font-size:10px;color:${textMuted};line-height:1.4;">${d}</div>
                  </div>
                </div>`
              ).join('')}
            </div>
          `)}

          <!-- 10. Governance -->
          ${sectionPage(`
            ${sectionHeader('10', 'Governance')}
            ${para('BITXON is committed to progressive decentralization. As the ecosystem matures, governance will transition to a DAO (Decentralized Autonomous Organization) structure, giving $BTX holders direct influence over key decisions.')}
            ${subHeading('Governance Scope')}
            <div style="background:${bg};border:1px solid ${border};border-radius:10px;padding:14px 16px;">
              ${['Protocol upgrades and feature prioritization', 'Fee structure adjustments', 'Treasury allocation for ecosystem development', 'Partnership approvals and strategic decisions', 'Staking reward parameters'].map(
                (it) => bulletItem(it)
              ).join('')}
            </div>
          `)}

          <!-- 11. Conclusion -->
          ${sectionPage(`
          <div style="background:${cardBg};border:1px solid rgba(0,180,255,0.3);border-radius:16px;${pad}margin:0;">
            ${sectionHeader('11', 'Conclusion')}
            ${para("BITXON represents more than just a token — it's the foundation of a comprehensive crypto ecosystem designed to empower users and drive innovation in the digital asset space. With a clear vision, strong tokenomics, robust security measures, and an ambitious roadmap, we are positioned to become a significant player in the cryptocurrency industry.")}
            ${para("We invite you to join us on this exciting journey. Whether you're a trader, investor, or crypto enthusiast, the BITXON ecosystem offers opportunities for growth, participation, and rewards. Together, we will build the future of cryptocurrency trading.")}
          </div>
          `)}

          <!-- 12. Legal Disclaimer -->
          ${sectionPage(`
            ${sectionHeader('12', 'Legal Disclaimer')}
            <p style="font-size:10px;line-height:1.6;color:${textMuted};margin:0 0 8px 0;">
              This whitepaper is for informational purposes only and does not constitute financial, legal, or investment advice. The information contained herein is subject to change without notice. Cryptocurrency investments carry significant risk, and the value of $BTX tokens may fluctuate significantly. Past performance is not indicative of future results.
            </p>
            <p style="font-size:10px;line-height:1.6;color:${textMuted};margin:0 0 8px 0;">
              Nothing in this whitepaper shall be deemed to constitute a prospectus or offer document of any sort. $BTX tokens are not intended to constitute securities in any jurisdiction.
            </p>
            <p style="font-size:10px;line-height:1.6;color:${textMuted};margin:0;">
              Always conduct your own research (DYOR) and consult with professional advisors before making any investment decisions. By participating in the BITXON ecosystem, you acknowledge that you understand and accept the risks involved.
            </p>
          `)}

          <!-- Footer -->
          <div style="padding:20px 0 10px 0;border-top:2px solid ${gold};text-align:center;margin:14px 32px 0 32px;">
            <div style="font-size:16px;font-weight:800;letter-spacing:2px;">
              <span style="color:${textPrimary};">BITXON</span>
            </div>
            <p style="font-size:9px;color:${textDim};margin:6px 0 0 0;">&copy; ${new Date().getFullYear()} BITXON. All rights reserved.</p>
          </div>

        </div>
      </div>
    `;
  };

  return (
    <div className="min-h-screen theme-page noise-overlay transition-colors duration-300" data-testid="whitepaper-page">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-t-border bg-t-elevated/95 shadow-theme-nav">
          <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 py-4 flex items-center justify-between">
          <PageLink to="/" className="flex items-center gap-3 group">
            <img src={LOGO_ICON_URL} alt="BITXON" className="h-8 w-8 object-contain" />
            <BrandWordmark className="text-lg font-bold text-t-heading" />
          </PageLink>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <PageLink 
              to="/" 
              className="flex items-center gap-2 text-t-muted hover:text-t-green transition-colors text-sm"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Back to Home</span>
            </PageLink>
            <button 
              onClick={handleDownloadPDF}
              disabled={isGeneratingPDF}
              className="flex items-center gap-2 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] text-black font-bold px-4 py-2 rounded-lg text-sm hover:opacity-90 transition-opacity disabled:opacity-70"
            >
              {isGeneratingPDF ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span className="hidden sm:inline">Generating...</span>
                </>
              ) : (
                <>
                  <Download size={16} />
                  <span className="hidden sm:inline">Download PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <div>
        {/* Hero Section */}
        <section className="relative pt-28 pb-16 overflow-hidden pdf-section">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,180,255,0.15),transparent)]" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#00B4FF]/10 rounded-full blur-3xl" />
        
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
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#00B4FF]/20 rounded-full blur-xl scale-150" />
                <img src={LOGO_ICON_URL} alt="BITXON" className="relative w-24 h-24 mx-auto" />
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-4">
              <span className="hero-headline-primary text-t-heading">BITXON </span>
              <span className="hero-headline-gradient">Whitepaper</span>
            </h1>
            <p className="text-t-green text-lg font-medium mb-2">Version 1.0 | March 2026</p>
            <p className="text-t-muted max-w-2xl mx-auto">
              The comprehensive guide to the BITXON ecosystem, tokenomics, and our vision for 
              building the next generation of cryptocurrency infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 pb-20">
        <div className="grid lg:grid-cols-[280px_1fr] gap-12">
          
          {/* Sidebar - Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className={wpSidebarCard}
              >
                <h3 className="text-t-heading font-bold mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-t-green" />
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {tableOfContents.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="w-full flex items-center gap-2 text-left text-sm text-t-muted hover:text-t-green hover:bg-t-blue/10 px-3 py-2 rounded-lg transition-all group"
                    >
                      <item.icon size={14} className="text-t-dim group-hover:text-t-green" />
                      <span className="truncate">{item.title}</span>
                    </button>
                  ))}
                </nav>
              </motion.div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="space-y-16">
            
            {/* Executive Summary */}
            <Section id="executive-summary">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <FileText size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">1. Executive Summary</h2>
                </div>
                
                <div className="max-w-none space-y-4">
                  <p className="text-t-body leading-relaxed">
                    BITXON ($BTX) represents a paradigm shift in the cryptocurrency ecosystem, serving as the foundational 
                    utility token for an ambitious project that seamlessly bridges decentralized and centralized finance. 
                    Built on the BNB Smart Chain (BEP-20), BITXON is engineered to create a comprehensive crypto ecosystem 
                    centered around our flagship product: <span className="text-t-green font-semibold">BITXON Exchange</span>.
                  </p>
                  
                  <p className="text-t-body leading-relaxed">
                    Unlike countless tokens that rely solely on speculation and hype, BITXON is designed with tangible 
                    utility at its core. Every token serves a purpose within our expanding ecosystem, from trading fee 
                    discounts to governance participation, staking rewards to exclusive access privileges.
                  </p>

                  <div className="grid md:grid-cols-3 gap-4 mt-8">
                    {[
                      { label: 'Total Supply', value: '100 Million', sub: '$BTX Tokens' },
                      { label: 'Network', value: 'BNB Chain', sub: 'BEP-20 Standard' },
                      { label: 'Launch', value: 'Q1 2026', sub: 'PancakeSwap' },
                    ].map((stat) => (
                      <div key={stat.label} className={`${wpInnerCard} p-4 text-center`}>
                        <p className="text-t-dim text-xs uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className="text-t-green font-bold text-xl">{stat.value}</p>
                        <p className="text-t-muted text-xs">{stat.sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Vision & Mission */}
            <Section id="vision-mission">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Target size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">2. Vision & Mission</h2>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-t-green mb-3">Our Vision</h3>
                    <p className="text-t-body leading-relaxed">
                      To become a leading force in the cryptocurrency industry by providing accessible, secure, and 
                      innovative trading solutions that empower individuals worldwide to participate in the global 
                      digital economy. We envision a future where the barriers between traditional finance and 
                      cryptocurrency are eliminated, creating seamless opportunities for wealth creation and 
                      financial freedom.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-t-green mb-3">Our Mission</h3>
                    <p className="text-t-body leading-relaxed">
                      To build a comprehensive crypto ecosystem that combines the benefits of decentralized finance 
                      (DeFi) with the efficiency and user experience of centralized exchanges. We are committed to:
                    </p>
                    <ul className="mt-4 space-y-3">
                      {[
                        'Democratizing access to advanced trading infrastructure',
                        'Providing institutional-grade security for all users',
                        'Creating sustainable value for token holders',
                        'Fostering a transparent and community-driven ecosystem',
                        'Continuously innovating to stay ahead of market demands'
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-t-body">
                          <CheckCircle size={18} className="text-t-green mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-t-green mb-3">Core Values</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { title: 'Security First', desc: 'Enterprise-grade protection for all assets and transactions' },
                        { title: 'Community Driven', desc: 'Decisions guided by community feedback and governance' },
                        { title: 'Innovation', desc: 'Continuous adoption of cutting-edge technology' },
                        { title: 'Transparency', desc: 'Open communication and clear documentation' },
                      ].map((value) => (
                        <div key={value.title} className={`${wpInnerCard} p-4`}>
                          <p className="text-t-heading font-semibold mb-1">{value.title}</p>
                          <p className="text-t-muted text-sm">{value.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Problem Statement */}
            <Section id="problem">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Lightbulb size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">3. Problem Statement</h2>
                </div>
                
                <div className="space-y-6">
                  <p className="text-t-body leading-relaxed">
                    The cryptocurrency market, despite its tremendous growth, continues to face significant challenges 
                    that hinder mainstream adoption and create barriers for both new and experienced users:
                  </p>
                  
                  <div className="space-y-4">
                    {[
                      {
                        title: 'Fragmented Ecosystem',
                        desc: 'Users must navigate multiple platforms for trading, staking, and DeFi activities, leading to poor user experience and increased security risks.'
                      },
                      {
                        title: 'Lack of Real Utility',
                        desc: 'The market is flooded with tokens that offer little to no real-world utility, relying solely on speculation and hype for value.'
                      },
                      {
                        title: 'Security Concerns',
                        desc: 'Exchange hacks, rug pulls, and smart contract vulnerabilities have eroded trust in the cryptocurrency space.'
                      },
                      {
                        title: 'Complex User Experience',
                        desc: 'Many platforms are designed for experienced traders, creating barriers for newcomers seeking to enter the market.'
                      },
                      {
                        title: 'Limited Integration',
                        desc: 'The gap between DeFi and CeFi creates inefficiencies and missed opportunities for users and projects alike.'
                      }
                    ].map((problem, i) => (
                      <div key={i} className={`flex gap-4 ${wpInnerCard} p-4`}>
                        <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-red-400 font-bold text-sm">{i + 1}</span>
                        </div>
                        <div>
                          <p className="text-t-heading font-semibold mb-1">{problem.title}</p>
                          <p className="text-t-muted text-sm">{problem.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* The BITXON Solution */}
            <Section id="solution">
              <div className={wpSectionCardAccent}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Rocket size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">4. The BITXON Solution</h2>
                </div>
                
                <div className="space-y-6">
                  <p className="text-t-body leading-relaxed">
                    BITXON addresses these challenges by building a unified ecosystem that combines the best aspects 
                    of decentralized and centralized finance. Our solution is built on four foundational pillars:
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        icon: Coins,
                        title: 'BITXON Token ($BTX)',
                        desc: 'The native utility token powering all ecosystem transactions, governance, and rewards. Built on BNB Chain for speed and efficiency.'
                      },
                      {
                        icon: Building,
                        title: 'BITXON Exchange',
                        desc: 'A next-generation centralized exchange offering spot trading, advanced charting, and institutional-grade security.'
                      },
                      {
                        icon: TrendingUp,
                        title: 'Staking & Rewards',
                        desc: 'Comprehensive staking programs allowing holders to earn passive income while supporting network security.'
                      },
                      {
                        icon: Globe,
                        title: 'Global Ecosystem',
                        desc: 'Cross-chain integration, launchpad access, and partnerships creating a comprehensive crypto ecosystem.'
                      }
                    ].map((pillar, i) => (
                      <div key={i} className={`${wpInnerCard} p-6 hover:border-t-blue/30 transition-colors`}>
                        <div className="w-12 h-12 rounded-xl bg-t-blue/10 flex items-center justify-center mb-4">
                          <pillar.icon size={24} className="text-t-green" />
                        </div>
                        <h4 className="text-t-heading font-semibold text-lg mb-2">{pillar.title}</h4>
                        <p className="text-t-muted text-sm leading-relaxed">{pillar.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Tokenomics */}
            <Section id="tokenomics">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Coins size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">5. Tokenomics</h2>
                </div>
                
                <div className="space-y-8">
                  {/* Token Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Token Name', value: 'BITXON' },
                      { label: 'Symbol', value: '$BTX', highlight: true },
                      { label: 'Total Supply', value: '100 Million' },
                      { label: 'Network', value: 'BNB Chain (BEP-20)' },
                    ].map((detail) => (
                      <div key={detail.label} className={`${wpInnerCard} p-4 text-center`}>
                        <p className="text-t-dim text-xs uppercase tracking-wider mb-1">{detail.label}</p>
                        <p className={`font-bold ${detail.highlight ? 'text-t-green' : 'text-t-heading'}`}>{detail.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Allocation Breakdown */}
                  <div>
                    <h3 className="text-xl font-semibold text-t-green mb-4">Token Allocation</h3>
                    <div className="space-y-3">
                      {tokenomicsAllocation.map((item, i) => (
                        <div key={i} className={`relative ${wpInnerCard} p-4 overflow-hidden`}>
                          <div 
                            className="absolute left-0 top-0 bottom-0 opacity-10"
                            style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                          />
                          <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div 
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                              />
                              <div>
                                <p className="text-t-heading font-semibold">{item.name}</p>
                                <p className="text-t-dim text-xs">{item.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-t-green font-bold">{item.percentage}%</p>
                              <p className="text-t-dim text-xs">{item.tokens} BTX</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Token Utility */}
            <Section id="utility">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Zap size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">6. Token Utility</h2>
                </div>
                
                <p className="text-t-body leading-relaxed mb-6">
                  $BTX is designed to be the cornerstone of the BITXON ecosystem, providing multiple use cases 
                  that create sustainable demand and value for token holders:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { title: 'Trading Fee Discounts', desc: 'Hold $BTX to unlock tiered discounts on trading fees across BITXON Exchange, with up to 50% reduction for top-tier holders.' },
                    { title: 'VIP Membership', desc: 'Access exclusive VIP tiers with premium benefits including priority support, early feature access, and exclusive trading pairs.' },
                    { title: 'Staking Rewards', desc: 'Earn passive income by staking your $BTX tokens in our secure staking pools with competitive APY rates.' },
                    { title: 'Governance Rights', desc: 'Participate in key decisions shaping the future of the BITXON ecosystem through our decentralized governance system.' },
                    { title: 'Launchpad Access', desc: 'Get exclusive early access to vetted token launches and IDO opportunities on the BITXON Launchpad.' },
                    { title: 'Referral Rewards', desc: 'Earn $BTX rewards for every successful referral to our ecosystem, creating additional passive income streams.' },
                  ].map((utility, i) => (
                    <div key={i} className={`${wpInnerCard} p-5 hover:border-t-blue/30 transition-colors`}>
                      <div className="flex items-start gap-3">
                        <CheckCircle size={20} className="text-t-green mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="text-t-heading font-semibold mb-1">{utility.title}</h4>
                          <p className="text-t-muted text-sm leading-relaxed">{utility.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* BITXON Exchange */}
            <Section id="exchange">
              <div className={wpSectionCardAccent}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Building size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">7. BITXON Exchange</h2>
                </div>
                
                <div className="space-y-6">
                  <p className="text-t-body leading-relaxed">
                    BITXON Exchange is our flagship product — a next-generation centralized cryptocurrency exchange 
                    designed for both beginners and professional traders. Our exchange combines institutional-grade 
                    security with an intuitive user interface.
                  </p>
                  
                  <div className="bg-t-blue/10 border border-t-blue/30 rounded-xl p-4">
                    <p className="text-t-green font-semibold">Expected Launch: Q2-Q3 2026 (Beta)</p>
                  </div>

                  <h3 className="text-xl font-semibold text-t-green">Key Features</h3>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { title: 'Spot Trading', desc: 'Advanced spot trading with real-time charts, multiple order types, and deep liquidity' },
                      { title: 'Security', desc: 'Multi-layer security with cold storage, 2FA, and comprehensive insurance coverage' },
                      { title: 'Fast Execution', desc: 'High-performance matching engine with sub-millisecond order execution' },
                      { title: 'Secure Wallets', desc: 'Enterprise wallet infrastructure with multi-signature protection' },
                      { title: 'Mobile Apps', desc: 'Native iOS and Android apps for trading on the go' },
                      { title: 'Fiat Support', desc: 'Multiple fiat on/off ramps for easy deposits and withdrawals' },
                    ].map((feature, i) => (
                      <div key={i} className={`${wpInnerCard} p-4`}>
                        <h4 className="text-t-heading font-semibold mb-2">{feature.title}</h4>
                        <p className="text-t-muted text-sm">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Roadmap */}
            <Section id="roadmap">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Map size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">8. Roadmap</h2>
                </div>
                
                <div className="space-y-4">
                  {roadmapPhases.map((phase, i) => (
                    <div 
                      key={i} 
                      className={`${wpInnerCard} p-5 transition-colors ${
                        phase.status === 'active' ? 'border-t-green/50' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${roadmapPhaseTagStyles[phase.status]}`}
                          >
                            {phase.phase}
                          </span>
                          <h4 className="text-t-heading font-semibold">{phase.title}</h4>
                        </div>
                        <span className="text-t-dim text-sm">{phase.period}</span>
                      </div>
                      <ul className="grid md:grid-cols-2 gap-2">
                        {phase.items.map((item, j) => (
                          <li key={j} className="flex items-center gap-2 text-t-muted text-sm">
                            <ChevronRight size={14} className="text-t-blue" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* Security & Compliance */}
            <Section id="security">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Shield size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">9. Security & Compliance</h2>
                </div>
                
                <div className="space-y-6">
                  <p className="text-t-body leading-relaxed">
                    Security is the foundation of everything we build. BITXON implements multiple layers of protection 
                    to ensure the safety of user assets and data.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { title: 'Smart Contract Audits', desc: 'All smart contracts undergo rigorous security audits by leading blockchain security firms' },
                      { title: 'Cold Storage', desc: '95% of all assets stored in air-gapped cold storage with multi-signature protection' },
                      { title: 'KYC/AML Compliance', desc: 'Full regulatory compliance with Know Your Customer and Anti-Money Laundering requirements' },
                      { title: 'Insurance Coverage', desc: 'Comprehensive insurance coverage protecting user assets against security breaches' },
                      { title: 'Penetration Testing', desc: 'Regular penetration testing and security assessments by external experts' },
                      { title: '24/7 Monitoring', desc: 'Real-time threat detection and response systems operating around the clock' },
                    ].map((item, i) => (
                      <div key={i} className={`flex items-start gap-3 ${wpInnerCard} p-4`}>
                        <Lock size={18} className="text-t-green mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="text-t-heading font-semibold mb-1">{item.title}</h4>
                          <p className="text-t-muted text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Governance */}
            <Section id="governance">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <Users size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">10. Governance</h2>
                </div>
                
                <div className="space-y-4">
                  <p className="text-t-body leading-relaxed">
                    BITXON is committed to progressive decentralization. As the ecosystem matures, governance will 
                    transition to a DAO (Decentralized Autonomous Organization) structure, giving $BTX holders 
                    direct influence over key decisions.
                  </p>
                  
                  <div className={`${wpInnerCard} p-5`}>
                    <h4 className="text-t-heading font-semibold mb-3">Governance Scope</h4>
                    <ul className="space-y-2">
                      {[
                        'Protocol upgrades and feature prioritization',
                        'Fee structure adjustments',
                        'Treasury allocation for ecosystem development',
                        'Partnership approvals and strategic decisions',
                        'Staking reward parameters'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-t-muted">
                          <CheckCircle size={16} className="text-t-green" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Section>

            {/* Conclusion */}
            <Section id="conclusion">
              <div className={wpSectionCardAccent}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B4FF] to-[#39FF14] flex items-center justify-center">
                    <CheckCircle size={20} className="text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">11. Conclusion</h2>
                </div>
                
                <div className="space-y-4">
                  <p className="text-t-body leading-relaxed">
                    BITXON represents more than just a token — it's the foundation of a comprehensive crypto ecosystem 
                    designed to empower users and drive innovation in the digital asset space. With a clear vision, 
                    strong tokenomics, robust security measures, and an ambitious roadmap, we are positioned to become 
                    a significant player in the cryptocurrency industry.
                  </p>
                  
                  <p className="text-t-body leading-relaxed">
                    We invite you to join us on this exciting journey. Whether you're a trader, investor, or crypto 
                    enthusiast, the BITXON ecosystem offers opportunities for growth, participation, and rewards. 
                    Together, we will build the future of cryptocurrency trading.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#00B4FF] to-[#39FF14] text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
                    >
                      Buy $BTX Now
                      <ChevronRight size={18} />
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 border-2 border-t-border-neutral text-t-body font-semibold px-6 py-3 rounded-xl hover:border-t-green hover:text-t-green transition-colors"
                    >
                      Explore Website
                    </button>
                  </div>
                </div>
              </div>
            </Section>

            {/* Legal Disclaimer */}
            <Section id="disclaimer">
              <div className={wpSectionCard}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-t-border-neutral/20 flex items-center justify-center">
                    <Scale size={20} className="text-t-muted" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-t-heading">12. Legal Disclaimer</h2>
                </div>
                
                <div className="max-w-none">
                  <p className="text-t-muted text-sm leading-relaxed">
                    This whitepaper is for informational purposes only and does not constitute financial, legal, 
                    or investment advice. The information contained herein is subject to change without notice. 
                    Cryptocurrency investments carry significant risk, and the value of $BTX tokens may fluctuate 
                    significantly. Past performance is not indicative of future results.
                  </p>
                  
                  <p className="text-t-muted text-sm leading-relaxed mt-4">
                    Nothing in this whitepaper shall be deemed to constitute a prospectus or offer document of any 
                    sort. $BTX tokens are not intended to constitute securities in any jurisdiction. This whitepaper 
                    does not constitute or form part of any opinion or any advice to sell, or any solicitation of 
                    any offer to purchase $BTX tokens.
                  </p>
                  
                  <p className="text-t-muted text-sm leading-relaxed mt-4">
                    Always conduct your own research (DYOR) and consult with professional advisors before making 
                    any investment decisions. By participating in the BITXON ecosystem, you acknowledge that you 
                    understand and accept the risks involved.
                  </p>
                </div>
              </div>
            </Section>

          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-t-border py-8 theme-page">
          <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-t-dim text-sm">
            <p>&copy; {new Date().getFullYear()} BITXON. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <PageLink to="/" className="text-t-muted hover:text-t-green transition-colors">Home</PageLink>
            </div>
          </div>
        </div>
      </footer>
      </div> {/* End Page Content */}
    </div>
  );
};

export default WhitepaperPage;

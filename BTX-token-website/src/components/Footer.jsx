import { motion } from 'framer-motion';
import PageLink from './PageLink';
import { Twitter, Send, MessageCircle, Mail, ExternalLink } from 'lucide-react';
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../config/support';
import { LOGO_URL, BRAND_NAME } from '../config/brand';
import BrandWordmark from './BrandWordmark';

// Social links — update hrefs once official channels are live
const SOCIAL = {
  telegram: 'https://t.me/bitxonofficial',   // update when live
  twitter:  'https://x.com/bitxonofficial',  // update when live
  discord:  'https://discord.gg/bitxon',     // update when live
  email:    SUPPORT_MAILTO,
};

const socialLinks = [
  { name: 'Telegram', icon: Send,          href: SOCIAL.telegram, color: 'hover:text-blue-400' },
  { name: 'Twitter',  icon: Twitter,       href: SOCIAL.twitter,  color: 'hover:text-sky-400' },
  { name: 'Discord',  icon: MessageCircle, href: SOCIAL.discord,  color: 'hover:text-indigo-400' },
  { name: 'Email',    icon: Mail,          href: SOCIAL.email,    color: 'hover:text-[#39FF14]', isMailto: true },
];

const footerLinks = {
  Product: [
    { name: 'Utility',    href: '#utility',     isPage: false },
    { name: 'Roadmap',    href: '#roadmap',     isPage: false },
  ],
  Resources: [
    { name: 'Whitepaper', href: '/whitepaper',  isPage: true  },
    { name: 'Tokenomics', href: '#tokenomics',  isPage: false },
    { name: 'How to Buy', href: '#how-to-buy',  isPage: false },
    { name: 'FAQ',        href: '#faq',         isPage: false },
  ],
  Community: [
    { name: 'Telegram',    href: SOCIAL.telegram, isExternal: true },
    { name: 'Twitter / X', href: SOCIAL.twitter,  isExternal: true },
    { name: 'Discord',     href: SOCIAL.discord,  isExternal: true },
    { name: 'Email',       href: SOCIAL.email,    isExternal: true },
  ],
};

export const Footer = () => {
  const scrollToSection = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative overflow-hidden bg-t-section border-t border-t-blue/20" data-testid="footer">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-t-blue/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 py-16 relative z-10">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="flex items-center gap-3 mb-6 group"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={LOGO_URL}
                alt={`${BRAND_NAME} Logo`}
                className="h-12 w-12 object-contain drop-shadow-[0_0_12px_rgba(0,180,255,0.35)]"
              />
              <BrandWordmark className="text-2xl font-bold text-t-heading" />
            </motion.a>
            <p className="text-t-muted text-sm leading-relaxed mb-6 max-w-sm">
              Building the future of crypto trading. BITXON powers a comprehensive ecosystem 
              bridging decentralized and centralized finance.
            </p>

            <p className="text-t-muted text-sm leading-relaxed mb-4 max-w-sm">
              <span className="text-t-heading font-semibold">Contact &amp; support</span>
              {' — '}
              <a
                href={SUPPORT_MAILTO}
                className="text-t-green font-medium underline-offset-2 hover:underline break-all"
                data-testid="footer-support-email"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  {...(social.isMailto
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className={`w-10 h-10 rounded-xl bg-t-panel flex items-center justify-center text-t-muted ${social.color} transition-colors`}
                  whileHover={{ y: -2 }}
                  data-testid={`footer-social-${social.name.toLowerCase()}`}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-t-heading font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => {
                  const isHash     = link.href.startsWith('#');
                  const isPage     = link.isPage || link.href.startsWith('/');
                  const isMailto   = link.href.startsWith('mailto:');
                  const cls = 'text-t-muted hover:text-t-green text-sm transition-colors inline-flex items-center gap-1';

                  if (isHash) {
                    return (
                      <li key={link.name}>
                        <a href={link.href}
                          onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                          className={cls}>
                          {link.name}
                        </a>
                      </li>
                    );
                  }
                  if (isPage) {
                    return (
                      <li key={link.name}>
                        <PageLink to={link.href} className={cls}>{link.name}</PageLink>
                      </li>
                    );
                  }
                  return (
                    <li key={link.name}>
                      <a href={link.href}
                        target={isMailto ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className={cls}>
                        {link.name}
                        {!isMailto && <ExternalLink size={12} />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Contract Address */}
        <div className="glass rounded-xl p-4 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-t-muted text-sm">Contract Address (BEP-20)</p>
              <code className="text-t-green text-sm font-mono break-all">0x7962f32a587c49ad4235ddc5982a0ae1945a2c01</code>
            </div>
            <span
              className="btn-secondary text-sm px-4 py-2 inline-flex items-center gap-2 cursor-default"
              data-testid="footer-bscscan-link"
            >
              View on BscScan
              <ExternalLink size={14} />
            </span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-t-border/30 pt-8 mb-8">
          <p className="text-t-muted text-xs leading-relaxed">
            <strong className="text-t-heading">Disclaimer:</strong> Cryptocurrency investments carry significant risk. 
            The value of $BTX tokens can fluctuate significantly. This website does not constitute financial advice. 
            Always conduct your own research (DYOR) and consult with a financial advisor before making any investment decisions. 
            Past performance is not indicative of future results. By using this website, you acknowledge that you understand 
            and accept these risks.
          </p>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-t-muted text-sm">
          <p>&copy; {new Date().getFullYear()} BITXON. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <PageLink to="/privacy" className="hover:text-t-green transition-colors">Privacy Policy</PageLink>
            <PageLink to="/terms" className="hover:text-t-green transition-colors">Terms of Service</PageLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

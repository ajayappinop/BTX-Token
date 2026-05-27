import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { BRAND_NAME, LOGO_URL, TOKEN_SYMBOL } from '../config/brand';
import BrandWordmark from './BrandWordmark';
import ThemeToggle from './ThemeToggle';
import { mobileMenuPanel, navBarScrolled, navBarTop, navLink, navLinkActive } from '../lib/themeClasses';

const NAV_LINKS = [
  { name: 'Utility',    href: '#utility',    isPage: false },
  { name: 'Roadmap',    href: '#roadmap',    isPage: false },
  { name: 'Tokenomics', href: '#tokenomics', isPage: false },
  { name: 'Whitepaper', href: '/whitepaper', isPage: true  },
  { name: 'FAQ',        href: '#faq',        isPage: false },
];

export const Navbar = () => {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const location  = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (link) => {
    setMenuOpen(false);
    if (link.isPage) {
      window.location.assign(link.href);
      return;
    }
    if (location.pathname !== '/') {
      window.location.assign(`/${link.href}`);
      return;
    }
    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isActive = (link) => {
    if (link.isPage) return location.pathname === link.href;
    return false;
  };

  return (
    <motion.header
      data-testid="navbar"
      initial={{ y: -120 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${scrolled ? navBarScrolled : navBarTop}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 xl:px-16 flex items-center gap-4">

          <motion.a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              if (location.pathname !== '/') window.location.assign('/');
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 flex-shrink-0 group"
            whileHover={{ scale: 1.02 }}
            data-testid="navbar-logo"
          >
            <img
              src={LOGO_URL}
              alt={BRAND_NAME}
              className="h-9 w-9 sm:h-10 sm:w-10 object-contain transition-transform group-hover:scale-105 drop-shadow-[0_0_12px_rgba(0,180,255,0.4)]"
            />
            <BrandWordmark className="text-lg sm:text-xl font-bold tracking-wide leading-none text-t-heading" />
          </motion.a>

          <nav className="hidden lg:flex items-center gap-1 ml-4">
            {NAV_LINKS.map((link) => (
              <motion.button
                key={link.name}
                onClick={() => handleLink(link)}
                className={isActive(link) ? navLinkActive : navLink}
                whileHover={{ y: -1 }}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </motion.button>
            ))}
          </nav>

          <div className="flex-1" />

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <motion.button
              type="button"
              className="flex items-center text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl brand-btn-gradient whitespace-nowrap"
              whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(57,255,20,0.45)' }}
              whileTap={{ scale: 0.97 }}
              data-testid="navbar-buy-btn"
            >
              Buy ${TOKEN_SYMBOL}
            </motion.button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg text-t-body hover:text-t-heading hover:bg-t-card transition-colors"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              data-testid="mobile-menu-btn"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen
                  ? <motion.span key="x"    initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X    size={20} /></motion.span>
                  : <motion.span key="menu" initial={{ rotate:  90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu size={20} /></motion.span>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={mobileMenuPanel}
            data-testid="mobile-menu"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
              <div className="flex items-center justify-between mb-3 sm:hidden">
                <span className="text-xs font-medium text-t-dim uppercase tracking-wider">Theme</span>
                <ThemeToggle />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 mb-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleLink(link)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                      isActive(link)
                        ? 'text-t-green bg-t-blue/15'
                        : 'text-t-nav hover:text-t-cyan hover:bg-t-card'
                    }`}
                  >
                    <ChevronRight size={14} className="text-t-blue flex-shrink-0" />
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

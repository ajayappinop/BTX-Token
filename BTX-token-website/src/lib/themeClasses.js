/** Shared Tailwind class strings wired to theme CSS variables (t-* colors). */

export const section = 'py-24 md:py-32 xl:py-36 relative overflow-hidden bg-t-section';
export const sectionAlt = 'py-24 md:py-32 xl:py-36 relative overflow-hidden bg-t-section-alt';

export const sectionLabel =
  'inline-block text-t-green text-sm font-semibold tracking-wider uppercase mb-4';

export const sectionTitle =
  'text-3xl md:text-4xl lg:text-5xl font-bold text-t-heading mb-5';

export const sectionDesc =
  'text-t-body text-base md:text-lg max-w-3xl mx-auto leading-relaxed';

export const glowOrbBlue =
  'absolute w-96 h-96 bg-t-blue/10 rounded-full blur-3xl pointer-events-none';

export const glowOrbGreen =
  'absolute w-96 h-96 bg-t-green/10 rounded-full blur-3xl pointer-events-none';

export const themeCard =
  'bg-t-card border border-t-blue/25 rounded-xl shadow-theme-card transition-colors duration-300';

export const themeCardHover =
  'hover:border-t-green/45';

export const chipCard =
  'bg-t-chip/95 backdrop-blur-sm border border-t-blue/30 rounded-xl';

export const navLink =
  'px-3.5 py-2 rounded-lg text-sm font-medium text-t-nav hover:text-t-cyan hover:bg-t-blue/10 transition-all';

export const navLinkActive =
  'px-3.5 py-2 rounded-lg text-sm font-medium text-t-green bg-t-blue/10';

export const btnPrimary =
  'brand-btn-gradient font-bold rounded-xl transition-all duration-300';

export const brandIconGradient =
  'brand-icon-gradient flex items-center justify-center';

export const btnOutline =
  'bg-transparent border-2 border-t-blue/40 hover:border-t-green text-t-silver hover:text-t-green font-semibold rounded-xl transition-all duration-300';

export const navBarScrolled =
  'bg-t-elevated/90 backdrop-blur-xl border-b border-t-blue/20 py-3 shadow-theme-nav';

export const navBarTop = 'bg-transparent py-4';

export const mobileMenuPanel =
  'lg:hidden backdrop-blur-xl border-b border-t-blue/20 bg-t-elevated/98 shadow-theme-card';

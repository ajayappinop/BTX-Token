import { ArrowLeft } from 'lucide-react';
import BrandWordmark from './BrandWordmark';
import ThemeToggle from './ThemeToggle';
import PageLink from './PageLink';
const LOGO_ICON_URL = '/images/bitxon-logo.png?v=2';

export const LegalPageLayout = ({ title, lastUpdated, children, testId }) => (
  <div
    className="min-h-screen theme-page noise-overlay transition-colors duration-300"
    data-testid={testId}
  >
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-t-border bg-t-elevated/95 shadow-theme-nav">
      <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16 py-4 flex items-center justify-between gap-4">
        <PageLink to="/" className="flex items-center gap-3 group">
          <img src={LOGO_ICON_URL} alt="BITXON" className="h-8 w-8 object-contain" />
          <BrandWordmark className="text-lg font-bold text-t-heading" />
        </PageLink>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <PageLink
            to="/"
            className="flex items-center gap-2 text-t-muted hover:text-t-green transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Home</span>
          </PageLink>
        </div>
      </div>
    </header>

    <main className="pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-t-heading mb-3">{title}</h1>
          {lastUpdated && (
            <p className="text-t-dim text-sm">Last updated: {lastUpdated}</p>
          )}
        </div>

        <div className="space-y-8 text-t-body leading-relaxed">{children}</div>

        <div className="mt-12 pt-8 border-t border-t-border flex flex-wrap gap-4 text-sm">
          <PageLink to="/privacy" className="text-t-muted hover:text-t-green transition-colors">
            Privacy Policy
          </PageLink>
          <PageLink to="/terms" className="text-t-muted hover:text-t-green transition-colors">
            Terms of Service
          </PageLink>
          <PageLink to="/" className="text-t-muted hover:text-t-green transition-colors">
            Home
          </PageLink>
        </div>
      </div>
    </main>
  </div>
);

export const LegalSection = ({ title, children }) => (
  <section>
    <h2 className="text-xl font-semibold text-t-heading mb-3">{title}</h2>
    <div className="space-y-3 text-t-body text-sm md:text-base">{children}</div>
  </section>
);

export default LegalPageLayout;

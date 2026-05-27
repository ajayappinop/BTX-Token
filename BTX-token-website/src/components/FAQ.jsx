import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../config/support';
import { glowOrbBlue, section, sectionDesc, sectionLabel, sectionTitle } from '../lib/themeClasses';

const faqs = [
  {
    question: 'What is BITXON ($BTX)?',
    answer: 'BITXON is a utility token built on the BNB Chain (BEP-20) that powers the BITXON ecosystem. It serves as the foundation for our upcoming centralized exchange (BITXON Exchange) and provides holders with trading fee discounts, staking rewards, VIP benefits, and exclusive ecosystem access.',
  },
  {
    question: 'How can I buy $BTX?',
    answer: 'You can buy $BTX on PancakeSwap. Simply connect your wallet (MetaMask or Trust Wallet), ensure you have BNB for the swap and gas fees, then paste the $BTX contract address and swap your BNB for $BTX tokens. Set slippage to 5-10% for best results.',
  },
  {
    question: 'What is the total supply of $BTX?',
    answer: 'The total supply of $BTX is 100 million tokens. The allocation includes 40% for liquidity, 15% for marketing, 15% for development, 15% for ecosystem rewards, 10% for team/reserve, and 5% for partnerships.',
  },
  {
    question: 'What is the BITXON trading platform?',
    answer: 'Our centralized trading platform is in development as part of the broader BITXON ecosystem. $BTX holders will receive priority access, trading fee discounts, and exclusive benefits when it launches. Follow our roadmap and community channels for updates.',
  },
  {
    question: 'Is $BTX safe? Has it been audited?',
    answer: 'Security is our top priority. The $BTX smart contract follows industry best practices and will undergo comprehensive security audits. We recommend always verifying the contract address and doing your own research (DYOR) before investing.',
  },
  {
    question: 'What benefits do $BTX holders get?',
    answer: 'Holding $BTX provides numerous benefits including: trading fee discounts on BITXON Exchange, VIP membership tiers, staking rewards, referral bonuses, early access to launchpad projects, and exclusive ecosystem features.',
  },
  {
    question: 'How can I contact the team?',
    answer: (
      <>
        You can reach us through our official social channels: Telegram, X (Twitter), and Discord — links are in the footer.
        For contact and support by email, write to{' '}
        <a
          href={SUPPORT_MAILTO}
          className="text-t-green font-medium underline underline-offset-2 hover:text-t-heading"
          data-testid="faq-support-email"
        >
          {SUPPORT_EMAIL}
        </a>
        {' '}(opens your default email app).
      </>
    ),
  },
];

export const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="faq"
      ref={ref}
      className={`section-padding relative overflow-hidden ${section}`}
      data-testid="faq-section"
    >
      <div className={`top-0 right-0 ${glowOrbBlue}`} />

      <div className="max-w-5xl mx-auto px-6 md:px-10 xl:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={sectionLabel}>FAQ</span>
          <h2 className={sectionTitle}>Frequently Asked Questions</h2>
          <p className={`${sectionDesc} max-w-2xl mx-auto`}>
            Find answers to common questions about BITXON and our ecosystem
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="card-glass border-none px-6 data-[state=open]:border-t-blue/50"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-t-heading hover:text-t-green text-left py-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-t-muted pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-t-muted mb-4">
            Still have questions?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <a
              href="https://t.me/bitxonofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="text-t-green hover:underline font-medium"
              data-testid="faq-contact-link"
            >
              Join our Telegram community for support →
            </a>
            <a
              href={SUPPORT_MAILTO}
              className="text-t-green hover:underline font-medium"
              data-testid="faq-email-link"
            >
              Email us at {SUPPORT_EMAIL} →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;

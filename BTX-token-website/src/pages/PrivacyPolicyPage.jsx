import { LegalPageLayout, LegalSection } from '../components/LegalPageLayout';
import { BRAND_NAME, CONTRACT_ADDRESS, TOKEN_SYMBOL } from '../config/brand';
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../config/support';

const LAST_UPDATED = 'March 2026';

export const PrivacyPolicyPage = () => (
  <LegalPageLayout
    title="Privacy Policy"
    lastUpdated={LAST_UPDATED}
    testId="privacy-policy-page"
  >
    <LegalSection title="Introduction">
      <p>
        This Privacy Policy describes how {BRAND_NAME} (&quot;we,&quot; &quot;us,&quot; or
        &quot;our&quot;) collects, uses, and shares information when you visit our website,
        interact with our content, or contact us. This policy applies to information collected
        through this website and related communication channels listed on the site.
      </p>
      <p>
        By using our website, you agree to the practices described in this policy. If you do not
        agree, please discontinue use of the website.
      </p>
    </LegalSection>

    <LegalSection title="Information We Collect">
      <p>We may collect the following types of information:</p>
      <ul className="list-disc pl-5 space-y-2 text-t-muted">
        <li>
          <strong className="text-t-heading">Information you provide:</strong> such as your email
          address or message content when you contact us at{' '}
          <a href={SUPPORT_MAILTO} className="text-t-green hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </li>
        <li>
          <strong className="text-t-heading">Technical and usage data:</strong> such as browser
          type, device type, operating system, pages viewed, referring URLs, and approximate
          location derived from IP address.
        </li>
        <li>
          <strong className="text-t-heading">Cookies and similar technologies:</strong> used to
          remember preferences (for example, theme settings) and to understand how the site is
          used.
        </li>
        <li>
          <strong className="text-t-heading">Blockchain data:</strong> public on-chain activity
          related to the {TOKEN_SYMBOL} token contract ({CONTRACT_ADDRESS}) is visible on public
          blockchains and is not controlled by this website.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="How We Use Information">
      <p>We use collected information to:</p>
      <ul className="list-disc pl-5 space-y-2 text-t-muted">
        <li>Operate, maintain, and improve the website</li>
        <li>Respond to inquiries and support requests</li>
        <li>Understand site usage and performance</li>
        <li>Protect against abuse, fraud, or security issues</li>
        <li>Comply with applicable legal obligations</li>
      </ul>
    </LegalSection>

    <LegalSection title="How We Share Information">
      <p>
        We do not sell your personal information. We may share information only in these
        circumstances:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-t-muted">
        <li>
          With service providers who assist in hosting, analytics, or communication (under
          confidentiality obligations)
        </li>
        <li>When required by law, regulation, legal process, or governmental request</li>
        <li>
          To protect the rights, safety, and security of {BRAND_NAME}, our users, or others
        </li>
        <li>In connection with a merger, acquisition, or asset sale (with notice where required)</li>
      </ul>
    </LegalSection>

    <LegalSection title="Third-Party Links and Services">
      <p>
        Our website may link to third-party sites or services (for example, social media,
        decentralized exchanges, or blockchain explorers). We are not responsible for the privacy
        practices of those third parties. Review their policies before providing personal
        information.
      </p>
    </LegalSection>

    <LegalSection title="Data Retention">
      <p>
        We retain information only as long as needed for the purposes described in this policy,
        unless a longer retention period is required by law. Technical logs and analytics data
        may be retained for a limited period for security and operational purposes.
      </p>
    </LegalSection>

    <LegalSection title="Security">
      <p>
        We use reasonable administrative, technical, and organizational measures to protect
        information. No method of transmission or storage is completely secure, and we cannot
        guarantee absolute security.
      </p>
    </LegalSection>

    <LegalSection title="Your Choices">
      <p>You may:</p>
      <ul className="list-disc pl-5 space-y-2 text-t-muted">
        <li>Disable cookies through your browser settings (some features may not work)</li>
        <li>Contact us to request access, correction, or deletion of information you provided</li>
        <li>Stop using the website at any time</li>
      </ul>
      <p>
        Depending on your location, you may have additional rights under applicable data
        protection laws. Contact us at{' '}
        <a href={SUPPORT_MAILTO} className="text-t-green hover:underline">
          {SUPPORT_EMAIL}
        </a>{' '}
        to exercise those rights where applicable.
      </p>
    </LegalSection>

    <LegalSection title="Children">
      <p>
        This website is not directed to individuals under 18. We do not knowingly collect
        personal information from children. If you believe we have received such information,
        contact us and we will take steps to delete it.
      </p>
    </LegalSection>

    <LegalSection title="International Users">
      <p>
        Information may be processed in countries other than your own. By using the website, you
        understand that your information may be transferred to and processed in those
        locations.
      </p>
    </LegalSection>

    <LegalSection title="Changes to This Policy">
      <p>
        We may update this Privacy Policy from time to time. The &quot;Last updated&quot; date at
        the top indicates when changes were last made. Continued use of the website after
        changes constitutes acceptance of the updated policy.
      </p>
    </LegalSection>

    <LegalSection title="Contact">
      <p>
        For privacy-related questions, contact us at{' '}
        <a href={SUPPORT_MAILTO} className="text-t-green hover:underline">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </LegalSection>
  </LegalPageLayout>
);

export default PrivacyPolicyPage;

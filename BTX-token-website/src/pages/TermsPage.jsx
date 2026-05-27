import { LegalPageLayout, LegalSection } from '../components/LegalPageLayout';
import PageLink from '../components/PageLink';
import { BRAND_NAME, CONTRACT_ADDRESS, TOKEN_SYMBOL } from '../config/brand';
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../config/support';

const LAST_UPDATED = 'March 2026';

export const TermsPage = () => (
  <LegalPageLayout title="Terms of Service" lastUpdated={LAST_UPDATED} testId="terms-page">
    <LegalSection title="Agreement to Terms">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of the {BRAND_NAME}{' '}
        website and related materials. By accessing or using this website, you agree to these Terms.
        If you do not agree, do not use the website.
      </p>
    </LegalSection>

    <LegalSection title="Not Financial or Legal Advice">
      <p>
        Content on this website is provided for general informational purposes only. Nothing on
        this site constitutes financial, investment, legal, tax, or other professional advice.
        Cryptocurrency and token transactions involve significant risk, including the possible
        loss of all value. You are solely responsible for your decisions and should consult
        qualified professionals before acting.
      </p>
      <p>
        {TOKEN_SYMBOL} is a utility token associated with the {BRAND_NAME} ecosystem. Holding or
        using {TOKEN_SYMBOL} does not represent ownership, equity, dividends, profit rights, or
        a guarantee of future value.
      </p>
    </LegalSection>

    <LegalSection title="Eligibility">
      <p>
        You must be at least 18 years old (or the age of majority in your jurisdiction) to use
        this website. You are responsible for ensuring that your use complies with laws and
        regulations applicable to you, including restrictions on digital assets in your region.
      </p>
    </LegalSection>

    <LegalSection title="Website and Ecosystem">
      <p>
        This website describes the {BRAND_NAME} project, including information about the{' '}
        {TOKEN_SYMBOL} token (BEP-20 on BNB Smart Chain). Features, products, and timelines
        described on the site (including exchange or platform development) may change. We do not
        guarantee that any planned feature will be released on a specific date or at all.
      </p>
      <p>
        Contract address for reference:{' '}
        <code className="text-t-green text-sm break-all">{CONTRACT_ADDRESS}</code>. Always verify
        the contract address on official channels and on a blockchain explorer before
        interacting on-chain.
      </p>
    </LegalSection>

    <LegalSection title="Third-Party Services">
      <p>
        On-chain activity (such as swaps on decentralized exchanges) occurs on third-party
        platforms, not on this website. We do not control third-party smart contracts, wallets,
        or services. Your use of those services is subject to their own terms and risks.
      </p>
    </LegalSection>

    <LegalSection title="Intellectual Property">
      <p>
        The website, branding, logos, text, and design elements are owned by or licensed to{' '}
        {BRAND_NAME} unless otherwise stated. You may not copy, modify, distribute, or create
        derivative works without prior written permission, except for personal, non-commercial
        viewing or sharing links to this site.
      </p>
    </LegalSection>

    <LegalSection title="Prohibited Conduct">
      <p>You agree not to:</p>
      <ul className="list-disc pl-5 space-y-2 text-t-muted">
        <li>Use the website for unlawful, fraudulent, or harmful purposes</li>
        <li>Attempt to gain unauthorized access to systems or data</li>
        <li>Interfere with the operation or security of the website</li>
        <li>Impersonate {BRAND_NAME} or misrepresent affiliation with the project</li>
        <li>Scrape or automate access in a way that burdens our infrastructure</li>
      </ul>
    </LegalSection>

    <LegalSection title="Disclaimer of Warranties">
      <p>
        THE WEBSITE AND ALL CONTENT ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;
        WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY,
        FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE
        WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.
      </p>
    </LegalSection>

    <LegalSection title="Limitation of Liability">
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, {BRAND_NAME} AND ITS CONTRIBUTORS SHALL NOT BE
        LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY
        LOSS OF PROFITS, DATA, OR GOODWILL, ARISING FROM YOUR USE OF THE WEBSITE OR RELIANCE ON
        ITS CONTENT, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
      </p>
    </LegalSection>

    <LegalSection title="Indemnification">
      <p>
        You agree to indemnify and hold harmless {BRAND_NAME} and its affiliates from claims,
        damages, losses, and expenses (including reasonable legal fees) arising from your use of
        the website or violation of these Terms.
      </p>
    </LegalSection>

    <LegalSection title="Changes">
      <p>
        We may modify these Terms at any time. Updated Terms will be posted on this page with a
        revised &quot;Last updated&quot; date. Your continued use after changes constitutes
        acceptance of the updated Terms.
      </p>
    </LegalSection>

    <LegalSection title="Governing Law">
      <p>
        These Terms are governed by applicable laws as determined by the project operator,
        without regard to conflict-of-law principles. Any disputes shall be resolved in the
        courts or forums specified by applicable law, unless otherwise required by mandatory
        consumer protections in your jurisdiction.
      </p>
    </LegalSection>

    <LegalSection title="Contact">
      <p>
        For questions about these Terms, contact{' '}
        <a href={SUPPORT_MAILTO} className="text-t-green hover:underline">
          {SUPPORT_EMAIL}
        </a>
        . See also our{' '}
        <PageLink to="/privacy" className="text-t-green hover:underline">
          Privacy Policy
        </PageLink>
        .
      </p>
    </LegalSection>
  </LegalPageLayout>
);

export default TermsPage;

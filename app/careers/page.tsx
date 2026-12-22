import Link from 'next/link';
import { Metadata } from 'next';
import { FoxDigits } from '@/src/foxhound/components/effect-canvases';
import { MailIcon } from '@/src/foxhound/components/icons';
import { SiteShell } from '@/src/foxhound/components/site-shell';

export const metadata: Metadata = {
  title: 'Careers | Foxhound Games',
  description: 'Open positions at Foxhound Games, and how to apply.',
};

export default function Page() {
  return (
    <SiteShell>
      <section className="fh-wrap">
        <div className="fh-pagehead">
          <div>
            <h1 className="fh-h1">Careers</h1>
            <p className="fh-lead">
              Want to make slots with us? Open roles are posted on this page.
            </p>
          </div>
          <FoxDigits />
        </div>
      </section>

      <section className="fh-wrap fh-end-88">
        <h2 className="fh-h2">Open positions</h2>
        <div className="fh-norole">
          <div className="fh-norole-title">No open positions right now</div>
          <div className="fh-norole-text">
            New roles will be listed here when they open.
          </div>
        </div>
      </section>

      <section className="fh-wrap fh-end-120">
        <div className="fh-banner fh-banner--apply">
          <div className="fh-banner-body">
            <h2 className="fh-h2">Don’t see your role?</h2>
            <p>
              Send us your CV and a portfolio or links to your work, and tell us
              what kind of role you are looking for.
            </p>
          </div>
          <a
            href="mailto:careers@foxhoundgames.com?subject=Job%20application"
            className="fh-btn fh-btn--light fh-btn--large"
          >
            <MailIcon />
            careers@foxhoundgames.com
          </a>
        </div>
        <p className="fh-note">
          How we handle the details you send is described in the{' '}
          <Link href="/privacy" className="fh-underline">
            privacy policy
          </Link>
          .
        </p>
      </section>
    </SiteShell>
  );
}

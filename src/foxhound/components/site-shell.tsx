import '../foxhound.css';
import { CookieBanner } from './cookie-banner';
import { DemoProvider } from './demo-player';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/** Header, footer, cookie banner and demo player around every page. */
export function SiteShell({
  backdrop,
  children,
}: {
  backdrop?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <DemoProvider>
      <div className="fh-site">
        {backdrop}
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <CookieBanner />
      </div>
    </DemoProvider>
  );
}

import { Metadata } from 'next';
import { CookieSettingsButton } from '@/src/foxhound/components/cookie-banner';
import { SiteShell } from '@/src/foxhound/components/site-shell';

export const metadata: Metadata = {
  title: 'Privacy policy | Foxhound Games',
  description:
    'How Foxhound Games Ltd handles personal data and cookies on foxhoundgames.com.',
};

const email = (
  <a href="mailto:info@foxhoundgames.com">info@foxhoundgames.com</a>
);

export default function Page() {
  return (
    <SiteShell>
      <div className="fh-prose">
        <h1>Privacy policy</h1>
        <p>
          This policy explains how Foxhound Games Ltd (“we”, “us”) handles
          personal data and cookies on foxhoundgames.com.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            Your email address and anything you choose to include when you email
            us.
          </li>
          <li>
            Basic technical data your browser sends when you visit, such as IP
            address, device and browser type, and the pages you view.
          </li>
          <li>Cookie data, as described in the Cookies section below.</li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your questions and requests.</li>
          <li>To keep the website running and secure.</li>
          <li>To understand how the website is used so we can improve it.</li>
        </ul>
        <p>
          We do not sell your personal data and we do not use it for anything
          unrelated to these purposes.
        </p>

        <h2>Game demos</h2>
        <p>
          The demos on this website are free to play. They use no real money and
          need no account. They are intended for adults aged 18 or over. A demo
          may be delivered by our game platform provider, which can process
          technical data such as your IP address in order to load the game.
        </p>

        <h2>Who we share it with</h2>
        <p>
          We share personal data only with service providers that help us run
          the website, such as hosting, email, analytics and game delivery, and
          only as far as they need it to do that job. We may also disclose data
          when the law requires it.
        </p>

        <h2>Storage and security</h2>
        <p>
          We keep personal data only for as long as it is needed for the purpose
          it was collected for, or for as long as the law requires. Access is
          limited to authorised people, and we take reasonable measures to
          protect the data we hold.
        </p>

        <h2>Your rights</h2>
        <p>You can ask us at any time to:</p>
        <ul>
          <li>give you a copy of the personal data we hold about you;</li>
          <li>correct or delete it;</li>
          <li>restrict how we use it, or object to our using it;</li>
          <li>transfer it to you or to another provider.</li>
        </ul>
        <p>
          To use any of these rights, email {email}. If you believe your data
          has been handled wrongly, you also have the right to complain to your
          local data protection authority.
        </p>

        <h2>Cookies</h2>
        <p>
          A cookie is a small text file your browser saves on your device.
          Essential cookies make the website work. Optional cookies, such as
          those used for statistics, are set only if you accept them.
        </p>
        <p>
          You can change your choice at any time in{' '}
          <CookieSettingsButton className="fh-textbutton fh-underline" />, or
          block and delete cookies in your browser settings. If you block all
          cookies, parts of the website may not work properly.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The latest version is
          always available on this page.
        </p>

        <h2>Contact</h2>
        <p>Questions about this policy or your data? Email {email}.</p>
      </div>
    </SiteShell>
  );
}

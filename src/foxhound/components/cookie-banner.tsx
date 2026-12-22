'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  readCookieChoice,
  saveCookieChoice,
  type CookieChoice,
} from '../cookie-consent';

const OPEN_EVENT = 'fh:cookie-settings';

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readCookieChoice()) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  const choose = (choice: CookieChoice) => {
    saveCookieChoice(choice);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div role="region" aria-label="Cookies" className="fh-cookies">
      <p>
        We use cookies to keep this site working and, if you agree, to see how
        it is used.{' '}
        <Link href="/privacy" className="fh-underline">
          Privacy policy
        </Link>
      </p>
      <div className="fh-cookies-btns">
        <button
          type="button"
          onClick={() => choose('all')}
          className="fh-btn fh-btn--accent"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose('essential')}
          className="fh-btn fh-btn--ghost"
        >
          Only essential
        </button>
      </div>
    </div>
  );
}

/** Reopens the banner so visitors can change their mind (privacy policy page). */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie settings
    </button>
  );
}

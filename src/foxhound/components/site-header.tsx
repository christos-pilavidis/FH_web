'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CloseIcon, MenuIcon } from './icons';

// Used in a plain link, because next/link loses the # part on Netlify.
const CONTACT_HREF = '/#contact';

const links = [
  { href: '/', label: 'Home' },
  { href: '/games', label: 'Games' },
  { href: '/about', label: 'About us' },
  { href: '/careers', label: 'Careers' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const navLinks = links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={close}
      // the home page has no highlighted link, as in the design
      aria-current={href !== '/' && pathname === href ? 'page' : undefined}
    >
      {label}
    </Link>
  ));

  return (
    <header className="fh-header">
      <nav aria-label="Primary" className="fh-nav">
        <Link
          href="/"
          onClick={close}
          aria-label="Foxhound Games home"
          className="fh-brand"
        >
          <Image
            src="/assets/images/foxhound/fox-mark.png"
            alt=""
            width={164}
            height={215}
            priority
            className="fh-brand-mark"
          />
          <Image
            src="/assets/images/foxhound/wordmark.png"
            alt=""
            width={627}
            height={142}
            priority
            className="fh-brand-word"
          />
        </Link>
        <div
          className={`fh-navlinks${pathname === '/' ? ' fh-navlinks--home' : ''}`}
        >
          {navLinks}
        </div>
        <a
          href={CONTACT_HREF}
          className="fh-btn fh-btn--accent fh-btn--small fh-navcta"
        >
          Get in touch
        </a>
        <button
          type="button"
          className="fh-burger"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="fh-mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon size={22} width={2} /> : <MenuIcon />}
        </button>
      </nav>
      {open && (
        <div id="fh-mobile-menu" className="fh-mobmenu">
          {navLinks}
          <a
            href={CONTACT_HREF}
            onClick={close}
            className="fh-btn fh-btn--accent"
          >
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}

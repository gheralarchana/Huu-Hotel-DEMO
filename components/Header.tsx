'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CalendarIcon } from './ActionIcons';
import { WhatsAppButton } from './WhatsAppButton';

const links = [
  ['Home', '/'], ['About Us', '/about-us'], ['Guest Review', '/guest-review'], ['Rooms', '/rooms'],
  ['Restaurants', '/dining'], ['Facilities', '/facilities'], ['Gallery', '/gallery'],
  ['Location & Access', '/location'], ['Contact', '/contact']
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isWarmTheme = pathname === '/' || pathname === '/about-us' || pathname === '/guest-review' || pathname === '/rooms' || pathname === '/room-detail' || pathname === '/dining' || pathname === '/facilities' || pathname === '/gallery' || pathname === '/location' || pathname === '/contact' || pathname === '/book-now';
  const isCurrentPage = (href: string) => pathname === href || (href === '/rooms' && pathname === '/room-detail');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${isWarmTheme ? 'home-header' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <Link className="site-brand" href="/" onClick={() => setOpen(false)}>
          <span className="site-brand__mark">HU</span>
          <span><span className="site-brand__name">HU&apos;U</span><span className="site-brand__meta">Gili Trawangan</span></span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <Link key={href} href={href} className={isCurrentPage(href) ? 'active' : ''} aria-current={isCurrentPage(href) ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <div className="site-actions">
          <Link className="site-button" href="/book-now"><CalendarIcon />Book Now</Link>
          <WhatsAppButton className="site-button site-button--whatsapp" />
          <button type="button" className={`site-menu-button ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-mobile-nav" onClick={() => setOpen(value => !value)}>
            <span className="menu-icon"><i /><i /><i /></span>
          </button>
        </div>
        <nav id="site-mobile-nav" className={`site-mobile-nav ${open ? 'is-open' : ''}`} aria-label="Mobile navigation">
          {links.map(([label, href]) => <Link key={href} href={href} className={isCurrentPage(href) ? 'active' : ''} aria-current={isCurrentPage(href) ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
          <div className="site-mobile-actions">
            <Link className="site-button" href="/book-now" onClick={() => setOpen(false)}><CalendarIcon />Book Now</Link>
            <WhatsAppButton className="site-button site-button--whatsapp" />
          </div>
        </nav>
      </div>
    </header>
  );
}

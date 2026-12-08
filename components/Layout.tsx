import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { LimitedOfferPopup } from './LimitedOfferPopup';

export function Layout({ children }: { children: ReactNode }) {
  return <><Header /><main className="site-page">{children}</main><Footer /><LimitedOfferPopup /></>;
}

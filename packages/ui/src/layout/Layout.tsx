import type { ReactNode } from 'react';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import type { NavLink } from './Header';

interface LayoutProps {
  children: ReactNode;
  storeName: string;
  navLinks: NavLink[];
  cartCount: number;
  onCartClick: () => void;
  announcement?: string | undefined;
  showAnnouncement?: boolean;
}

export const Layout = ({
  children,
  storeName,
  navLinks,
  cartCount,
  onCartClick,
  announcement,
  showAnnouncement = false,
}: LayoutProps) => (
  <div className="min-h-screen bg-stone-50 font-body text-stone-900">
    {showAnnouncement && announcement && (
      <AnnouncementBar text={announcement} />
    )}
    <Header
      storeName={storeName}
      navLinks={navLinks}
      cartCount={cartCount}
      onCartClick={onCartClick}
    />
    <main>{children}</main>
  </div>
);

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import Logo from '@/components/Logo/Logo';
import { WhatsAppIcon, InstagramIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import NAV_LINKS from '@/data/navigation';
import styles from './Navbar.module.css';

const isActive = (pathname, href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close the menu when the route changes (adjusting state during render).
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((v) => !v);
  };

  return (
    <header className={styles.header} data-scrolled={scrolled || open} data-open={open}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Keiki Corner home">
          <Logo height={68} fluid priority className={styles.logo} sizes="90px" />
          {business.logo.pairWithName && (
            <span className={styles.brandText}>
              <span className={styles.brandName}>{business.name}</span>
              <span className={styles.brandSince}>Since {business.established}</span>
            </span>
          )}
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul role="list" className={styles.links}>
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link} aria-current={active ? 'page' : undefined}>
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className={styles.activeMark}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a
            href={whatsappLink(generalEnquiry)}
            className={`btn btn-small ${styles.order}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>Order now</span>
          </a>
          <button
            type="button"
            className={styles.menuButton}
            onClick={toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.drawer}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className={styles.drawerNav}>
              <ol role="list">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      className={styles.drawerLink}
                      aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className={styles.drawerNum}>{String(i + 1).padStart(2, '0')}</span>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ol>
            </nav>
            <motion.div
              className={styles.drawerFoot}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <a href={whatsappLink(generalEnquiry)} className="btn btn-block" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Order on WhatsApp
              </a>
              <div className={styles.drawerContact}>
                {business.contact.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`}>
                    <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                    {p.display}
                  </a>
                ))}
                <a href={business.social.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon size={16} />
                  {business.social.instagramHandle}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

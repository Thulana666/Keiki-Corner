'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  const [hovered, setHovered] = useState(null);
  const [menuTop, setMenuTop] = useState(null);
  const headerRef = useRef(null);
  const reduce = useReducedMotion();
  const slide = reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 };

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
    // The menu panel opens just under the bar, wherever the bar is on screen.
    const rect = headerRef.current?.getBoundingClientRect();
    if (rect) setMenuTop(Math.round(rect.bottom) - 4);
    setOpenedAt(pathname);
    setOpen((v) => !v);
  };

  return (
    <header ref={headerRef} className={styles.header} data-scrolled={scrolled} data-open={open}>
      <div className={`container ${styles.wrap}`}>
        <div className={`liquid-glass ${styles.bar}`}>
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
            {/* A pill slides to the link under the pointer; a solid pill marks the current page. */}
            <ul role="list" className={styles.links} onMouseLeave={() => setHovered(null)}>
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={styles.link}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={() => setHovered(link.href)}
                      onFocus={() => setHovered(link.href)}
                      onBlur={() => setHovered(null)}
                    >
                      {hovered === link.href && !active && (
                        <motion.span layoutId="nav-hover" className={styles.hoverPill} transition={slide} />
                      )}
                      {active && <motion.span layoutId="nav-active" className={styles.activePill} transition={slide} />}
                      <span className={styles.linkLabel}>{link.label}</span>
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
              {open ? <X size={22} strokeWidth={1.7} /> : <Menu size={22} strokeWidth={1.7} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            className={styles.scrim}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={`liquid-glass ${styles.drawer}`}
            style={menuTop ? { top: menuTop } : undefined}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./Icons";
import XwakedLogo from "./XwakedLogo";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return pathname === path || (path !== '/' && pathname?.startsWith(path + '/'));
  };

  const navItems = [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} aria-label="xwaked Home" onClick={closeMenu}>
          <XwakedLogo variant="light" size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Main Navigation">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href} 
                  className={`${styles.navLink} ${isActive(item.href) ? styles.active : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className={styles.headerRight}>
          <div className={styles.navCta}>
            <Link href="/contact" className="btn-primary btn-accent">
              Start a Project &rarr;
            </Link>
          </div>

          <button 
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className={styles.mobileOverlay}>
          <div className={styles.mobileMenu}>
            <ul className={styles.mobileNavList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href} 
                    onClick={closeMenu}
                    className={`${styles.mobileNavLink} ${isActive(item.href) ? styles.mobileActive : ''}`}
                  >
                    <span>{item.label}</span>
                    <span className={styles.mobileArrow}>&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className={styles.mobileActions}>
              <Link href="/contact" onClick={closeMenu} className={styles.mobilePrimaryBtn}>
                Start a Project &rarr;
              </Link>
              <a 
                href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20interested%20in%20starting%20a%20project%20with%20Xwaked!" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.mobileWhatsAppBtn}
              >
                <WhatsAppIcon size={18} style={{ marginRight: '6px' }} />
                <span>Chat on WhatsApp &rarr;</span>
              </a>
            </div>

            <div className={styles.mobileFooterInfo}>
              <p>Direct with Prince Mishra · Founder &amp; Developer</p>
              <p className={styles.mobileEmail}>mrprimi91@gmail.com</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

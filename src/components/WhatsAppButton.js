"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from './Icons';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setHasScrolled(window.scrollY > 120);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, [pathname]);

  const isVisible = !isHomePage || hasScrolled;

  const phoneNumber = "919889338352";
  const defaultMessage = encodeURIComponent(
    "Hi Prince, I checked xwaked.com and would like to discuss a website project for my business."
  );
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${defaultMessage}`;

  return (
    <aside
      className={`${styles.container} ${isVisible ? styles.visible : styles.hidden}`}
      aria-label="Direct WhatsApp Support"
      aria-hidden={!isVisible}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
        aria-label="Chat directly on WhatsApp with Prince Mishra"
        title="Chat on WhatsApp"
        tabIndex={isVisible ? 0 : -1}
      >
        <WhatsAppIcon size={26} className={styles.icon} />
      </a>
    </aside>
  );
}

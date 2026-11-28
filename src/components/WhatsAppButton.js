"use client";

import { WhatsAppIcon } from './Icons';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton() {
  const phoneNumber = "919889338352";
  const defaultMessage = encodeURIComponent("Hi Prince, I checked xwaked.com and would like to discuss a website project for my business.");
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${defaultMessage}`;

  return (
    <aside 
      className={styles.container}
      aria-label="Direct WhatsApp Support"
    >
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
        aria-label="Chat directly on WhatsApp with Prince Mishra"
      >
        <span className={styles.iconWrapper}>
          <WhatsAppIcon size={22} className={styles.icon} />
        </span>
        <span className={styles.text}>Chat on WhatsApp</span>
        <span className={styles.onlinePulse} title="Available for project inquiries"></span>
      </a>
    </aside>
  );
}

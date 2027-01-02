import Link from 'next/link';
import Button from './Button';
import Section from './Section';
import { WhatsAppIcon } from './Icons';
import styles from './CtaSection.module.css';

export default function CtaSection() {
  return (
    <Section id="final-cta" className={styles.ctaSection}>
      <div className={styles.ctaContainer}>
        
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: 'var(--accent-color)',
          marginBottom: '12px'
        }}>
          Ready to Elevate Your Business?
        </div>

        <h2 className={styles.headline}>
          Your website should do <span className="brand-highlight">more</span><br className={styles.break} /> than just exist<span className="brand-dot">.</span>
        </h2>
        
        <p className={styles.supportingCopy}>
          Let&apos;s build a digital experience that makes your clinic, firm, or showroom look established, trustworthy, and worth choosing.
        </p>
        
        <div className={styles.buttonGroup}>
          <Button href="/contact" variant="accent" className={styles.primaryButton}>
            Start Your Project &rarr;
          </Button>
          <a 
            href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20interested%20in%20starting%20a%20project%20with%20Xwaked!" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.whatsappAction}
          >
            <WhatsAppIcon size={18} style={{ marginRight: '6px' }} />
            <span>Talk on WhatsApp &rarr;</span>
          </a>
        </div>
        
        <p className={styles.reassurance}>
          No obligation. Share what you&apos;re trying to build and I&apos;ll recommend the leanest, most effective approach.
        </p>

        <div style={{ marginTop: '16px' }}>
          <Link href="/pricing" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textDecoration: 'underline' }}>
            Or explore our transparent pricing packages (starting from ₹14,999) &rarr;
          </Link>
        </div>

      </div>
    </Section>
  );
}

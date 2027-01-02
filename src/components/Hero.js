import Button from './Button';
import HeroShowcase from './HeroShowcase';
import { WhatsAppIcon, CheckIcon } from './Icons';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Column: Typography & CTAs */}
        <div className={styles.content}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.verifiedDot}></span>
            <p className={styles.eyebrow}>Web Design &amp; Development · For Indian Businesses</p>
          </div>
          
          <h1 className={styles.headline}>
            Websites that make <br className={styles.desktopBreak} />
            businesses look worth <br className={styles.desktopBreak} />
            <span className="brand-highlight">choosing</span><span className="brand-dot">.</span>
          </h1>
          
          <p className={styles.description}>
            I design and develop custom, fast, high-trust websites for clinics, restaurants, professional firms, showrooms, and modern brands across India — engineered to build instant credibility and generate genuine customer enquiries.
          </p>
          
          <div className={styles.ctaGroup}>
            <Button href="/contact" variant="accent" className={styles.primaryCta}>
              Start Your Project &rarr;
            </Button>
            <Button href="/pricing" variant="secondary" className={styles.secondaryCta}>
              View Pricing (₹)
            </Button>
            <a 
              href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20interested%20in%20discussing%20a%20website%20project%20for%20my%20business" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.whatsappPill}
              aria-label="Direct WhatsApp Chat"
            >
              <WhatsAppIcon size={18} className={styles.waIcon} />
              <span>WhatsApp Quick Chat</span>
            </a>
          </div>
          
          <div className={styles.proofRow}>
            <div className={styles.proofItem}>
              <CheckIcon size={14} className={styles.checkIcon} />
              <span>Direct with Developer</span>
            </div>
            <span className={styles.dot}>&bull;</span>
            <div className={styles.proofItem}>
              <CheckIcon size={14} className={styles.checkIcon} />
              <span>Starting from ₹14,999</span>
            </div>
            <span className={styles.dot}>&bull;</span>
            <div className={styles.proofItem}>
              <CheckIcon size={14} className={styles.checkIcon} />
              <span>7–14 Day Delivery</span>
            </div>
            <span className={styles.dot}>&bull;</span>
            <div className={styles.proofItem}>
              <CheckIcon size={14} className={styles.checkIcon} />
              <span>100% Asset Ownership</span>
            </div>
          </div>
        </div>

        {/* Right Column: Auto-Rotating Interactive Visual Showcase */}
        <HeroShowcase />
      </div>
    </section>
  );
}

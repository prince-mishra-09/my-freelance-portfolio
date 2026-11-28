import Link from 'next/link';
import Image from 'next/image';
import Button from './Button';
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
            choosing.
          </h1>
          
          <p className={styles.description}>
            I design and develop custom, fast, high-trust websites for clinics, professional firms, showrooms, and growing businesses across India — engineered to build instant credibility and generate genuine customer enquiries.
          </p>
          
          <div className={styles.ctaGroup}>
            <Button href="/contact" variant="primary" className={styles.primaryCta}>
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

        {/* Right Column: Visual Showcase */}
        <div className={styles.visuals}>
          <div className={styles.visualWrapper}>
            
            {/* Desktop Mockup */}
            <div className={styles.desktopFrame}>
              <div className={styles.browserHeader}>
                <span className={styles.dotRed}></span>
                <span className={styles.dotYellow}></span>
                <span className={styles.dotGreen}></span>
                <span className={styles.browserUrl}>xwaked.com/work/taxpex</span>
              </div>
              <div className={styles.frameContent}>
                <Image 
                  src="/images/projects/taxpex/taxpex-desktop.webp" 
                  alt="Taxpex desktop business website preview designed by Xwaked" 
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                  priority 
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              </div>
            </div>

            {/* Mobile Mockup (overlapping) */}
            <div className={styles.mobileFrame}>
              <div className={styles.mobileNotch}></div>
              <div className={styles.frameContent}>
                <Image 
                  src="/images/projects/interior/interior-design-mobile.webp" 
                  alt="Interior Design mobile website preview designed by Xwaked" 
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                  priority 
                  sizes="200px"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

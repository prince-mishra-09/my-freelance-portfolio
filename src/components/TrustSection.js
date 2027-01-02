import Link from 'next/link';
import Image from 'next/image';
import Section from './Section';
import styles from './TrustSection.module.css';

const trustFramework = [
  {
    title: "Direct Single-Point Contact",
    description: "You work directly with Prince Mishra (Designer & Developer). No junior account reps, no frustrating tickets, and no lost context."
  },
  {
    title: "100% Asset & Code Ownership",
    description: "Your domain, design assets, and Next.js code belong strictly to you. No proprietary CMS lock-in or recurring software ransom."
  },
  {
    title: "Transparent 50/50 Milestones",
    description: "Pay 50% advance to initiate wireframes and design, and the final 50% only after approving the live staging site before launch."
  },
  {
    title: "Post-Launch Peace of Mind",
    description: "Every website launch is backed by up to 60 days of complimentary technical support, browser checks, and minor adjustments."
  }
];

export default function TrustSection() {
  return (
    <Section id="trust" className={styles.trustSection}>
      
      <div className={styles.header}>
        <div style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '0.75rem', 
          fontWeight: 600, 
          textTransform: 'uppercase', 
          letterSpacing: '0.1em', 
          color: 'var(--accent-color)', 
          marginBottom: '8px' 
        }}>
          Credibility & Peace of Mind
        </div>
        <h2 className={styles.title}>Built with <span className="brand-highlight">real trust</span> in mind<span className="brand-dot">.</span></h2>
        <p className={styles.subtitle}>
          In India, business relationships are built on accountability. We make working together straightforward, transparent, and respectful of your investment.
        </p>
      </div>

      <div className={styles.frameworkGrid}>
        {trustFramework.map((item, idx) => (
          <div key={idx} className={styles.frameworkItem}>
            <h3 className={styles.itemTitle}>{item.title}</h3>
            <p className={styles.itemDescription}>{item.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.testimonialContainer}>
        <div className={styles.testimonialWrapper}>
          <div className={styles.testimonialContent}>
            
            <p className={styles.note}>Verified Client Experience</p>

            {/* Testimonial */}
            <blockquote className={styles.quote}>
              &ldquo;Working with Xwaked was a seamless experience. They understood our business goals perfectly and delivered a digital experience that exceeded our expectations.&rdquo;
            </blockquote>
            
            <div className={styles.authorArea}>
              <div className={styles.avatarPlaceholder}>
                <span className={styles.avatarText}>NC</span>
              </div>
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>Nishant Singh Chahuhaan</span>
                <span className={styles.authorRole}>Devaksa</span>
                <a href="https://devaksa.org/" target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  Visit Live Client Website &rarr;
                </a>
              </div>
            </div>

          </div>

          {/* WhatsApp Screenshot Proof */}
          <div className={styles.whatsappPlaceholder} style={{ position: 'relative', overflow: 'hidden', padding: 0 }}>
            <Image 
              src="/images/trust/devaska.png" 
              alt="Verified WhatsApp client feedback from Nishant Singh Chahuhaan of Devaksa"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          
        </div>
      </div>

    </Section>
  );
}

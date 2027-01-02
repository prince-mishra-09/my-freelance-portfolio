import Link from 'next/link';
import Section from './Section';
import { pricingTiers } from '@/data/pricing';
import { LightbulbIcon, CheckIcon } from './Icons';
import styles from './PricingSection.module.css';

export default function PricingSection({ showTitle = true, showFaqLink = true }) {
  return (
    <Section id="pricing" className={styles.pricingSection} background="secondary">
      {showTitle && (
        <div className={styles.header}>
          <div className={styles.eyebrowBadge}>Transparent Pricing</div>
          <h2 className={styles.title}>Clear, honest investment. <span className="brand-highlight">No hidden surprises</span><span className="brand-dot">.</span></h2>
          <p className={styles.subtitle}>
            Indian business owners deserve transparent pricing with zero mystery. Every package is custom-designed, fast, mobile-first, and built to turn visitors into enquiries.
          </p>
        </div>
      )}

      <div className={styles.grid}>
        {pricingTiers.map((tier) => (
          <div 
            key={tier.id} 
            className={`${styles.card} ${tier.popular ? styles.popularCard : ''}`}
          >
            {tier.popular && (
              <div className={styles.badge}>Most Popular for SMBs</div>
            )}

            <div className={styles.cardHeader}>
              <h3 className={styles.tierName}>{tier.name}</h3>
              <p className={styles.tagline}>{tier.tagline}</p>
            </div>

            <div className={styles.priceContainer}>
              <div className={styles.priceRow}>
                <span className={styles.price}>{tier.price}</span>
              </div>
              <p className={styles.billingNote}>{tier.billingNote}</p>
            </div>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Timeline</span>
                <span className={styles.metaValue}>{tier.deliveryTime}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Revisions</span>
                <span className={styles.metaValue}>{tier.revisions}</span>
              </div>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.featureSection}>
              <p className={styles.featureHeader}>What&apos;s Included:</p>
              <ul className={styles.featureList}>
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className={styles.featureItem}>
                    <CheckIcon size={16} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {tier.notIncluded && tier.notIncluded.length > 0 && (
              <div className={styles.exclusionSection}>
                <p className={styles.exclusionHeader}>Not Included (Transparent):</p>
                <ul className={styles.exclusionList}>
                  {tier.notIncluded.map((ex, eIdx) => (
                    <li key={eIdx} className={styles.exclusionItem}>
                      <span className={styles.dash}>—</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={styles.ctaWrapper}>
              <Link 
                href={tier.ctaLink} 
                className={tier.popular ? styles.primaryBtn : styles.secondaryBtn}
              >
                {tier.ctaText} &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.footerNotice}>
        <div className={styles.noticeBox}>
          <div className={styles.noticeIcon}>
            <LightbulbIcon size={22} />
          </div>
          <div className={styles.noticeText}>
            <strong>Need a custom scope or have specific budget constraints?</strong> Every business is unique. We can tailor a lean package that fits your exact requirements.
          </div>
          <Link href="/contact" className={styles.quoteLink}>
            Get a Custom Quote &rarr;
          </Link>
        </div>

        {showFaqLink && (
          <div className={styles.fullPricingLink}>
            <Link href="/pricing" className={styles.moreDetailsLink}>
              View Full Pricing FAQ & Post-Launch Guarantee &rarr;
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import CtaSection from '@/components/CtaSection';
import { MapPinIcon, WhatsAppIcon } from '@/components/Icons';
import styles from './page.module.css';

export const metadata = {
  title: 'About Prince Mishra & Xwaked | Direct Web Design & Development',
  description: 'Meet Prince Mishra, the designer & developer behind Xwaked. Bespoke, high-trust digital experiences for Indian clinics, professional firms, and growing businesses.',
  openGraph: {
    title: 'About Prince Mishra & Xwaked | Direct Web Design & Development',
    description: 'Meet Prince Mishra, the designer & developer behind Xwaked. Bespoke, high-trust digital experiences for Indian clinics, professional firms, and growing businesses.',
    url: 'https://xwaked.com/about',
  }
};

export default function AboutPage() {
  return (
    <main className={styles.aboutPage}>
      {/* Header */}
      <header className={styles.pageHeader}>
        <div className={`container ${styles.headerContainer}`}>
          <span className={styles.eyebrow}>The Person Behind Xwaked</span>
          <h1 className={styles.title}>
            Direct collaboration.<br />No agency layers.
          </h1>
          <p className={styles.subtitle}>
            I&apos;m <strong>Prince Mishra</strong>, an independent website designer and full-stack developer based in India. I help clinics, professional firms, and retail showrooms build digital credibility that actually wins clients.
          </p>
        </div>
      </header>

      {/* Founder Story & Profile Section */}
      <section className={styles.founderSection}>
        <div className={`container ${styles.founderLayout}`}>
          
          {/* Left Column: Photo Frame / Profile Card */}
          <div className={styles.profileCard}>
            <div className={styles.photoContainer}>
              <div className={styles.photoWrapper}>
                <Image 
                  src="/images/about/prince.png"
                  alt="Prince Mishra — Founder & Developer at XWAKED"
                  fill
                  priority
                  style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className={styles.photoImg}
                />
              </div>
              <div className={styles.photoNote}>
                <strong>Prince Mishra</strong>
                <p>Founder &amp; Full-Stack Developer</p>
                <span className={styles.locationBadge}>
                  <MapPinIcon size={13} style={{ marginRight: '4px' }} />
                  <span>India · Nationwide Collaboration</span>
                </span>
              </div>
            </div>

            <div className={styles.quickFacts}>
              <div className={styles.factRow}>
                <span className={styles.factLabel}>Focus</span>
                <span className={styles.factValue}>Clinics, Showrooms, CA Firms &amp; Brands</span>
              </div>
              <div className={styles.factRow}>
                <span className={styles.factLabel}>Tech Stack</span>
                <span className={styles.factValue}>Next.js, React, Clean Modern CSS</span>
              </div>
              <div className={styles.factRow}>
                <span className={styles.factLabel}>Communication</span>
                <span className={styles.factValue}>Direct WhatsApp &amp; Phone</span>
              </div>
            </div>

            <a 
              href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'd%20like%20to%20connect%20regarding%20a%20website%20project" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.profileWhatsAppBtn}
            >
              <WhatsAppIcon size={18} style={{ marginRight: '6px' }} />
              <span>Chat Directly on WhatsApp &rarr;</span>
            </a>
          </div>

          {/* Right Column: The Philosophy & Story */}
          <div className={styles.storyContent}>
            <div className={styles.storyBlock}>
              <h2 className={styles.blockTitle}>Why I Started XWAKED</h2>
              <p>
                I noticed a frustrating dilemma faced by Indian business owners:
              </p>
              <p>
                On one hand, traditional digital agencies charge inflated fees, hand your project off to junior interns, take months to deliver, and communicate through slow, formal ticketing systems.
              </p>
              <p>
                On the other hand, cheap local freelancers often install bloated ₹3,000 WordPress themes that break on mobile phones, load agonizingly slow, and get abandoned whenever you need a quick fix.
              </p>
              <p>
                <strong>XWAKED was created as the high-integrity middle path:</strong> senior-level craftsmanship and ultra-fast Next.js engineering delivered with the speed, transparency, and personal accountability of an independent partner.
              </p>
            </div>

            <div className={styles.storyBlock}>
              <h2 className={styles.blockTitle}>My 4 Core Commitments to You</h2>
              <div className={styles.commitmentsList}>
                <div className={styles.commitmentItem}>
                  <div className={styles.itemNumber}>01</div>
                  <div>
                    <h3>Direct Access to the Builder</h3>
                    <p>You never talk to an account executive or sales rep. I personally design every screen and write every line of code.</p>
                  </div>
                </div>

                <div className={styles.commitmentItem}>
                  <div className={styles.itemNumber}>02</div>
                  <div>
                    <h3>Business Clarity Over Visual Fluff</h3>
                    <p>I don&apos;t make sites just to look artistic. Every section must communicate trust, explain your offering, and drive genuine enquiries.</p>
                  </div>
                </div>

                <div className={styles.commitmentItem}>
                  <div className={styles.itemNumber}>03</div>
                  <div>
                    <h3>100% Asset Ownership</h3>
                    <p>You own all your code, design assets, and hosting accounts. No proprietary vendor lock-in or recurring ransom fees.</p>
                  </div>
                </div>

                <div className={styles.commitmentItem}>
                  <div className={styles.itemNumber}>04</div>
                  <div>
                    <h3>Transparent Rupee (₹) Pricing</h3>
                    <p>Clear, fixed project quotes upfront. You know exactly what is included, what is excluded, and when your site will launch.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Comparison: Working with XWAKED vs Agencies vs Cheap Freelancers */}
      <section className={styles.comparisonSection}>
        <div className={`container ${styles.compContainer}`}>
          <div className={styles.compHeader}>
            <span className={styles.compEyebrow}>How We Compare</span>
            <h2>Why Indian businesses choose XWAKED</h2>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.compTable}>
              <thead>
                <tr>
                  <th>Factor</th>
                  <th className={styles.highlightCol}>XWAKED (Direct Partner)</th>
                  <th>Traditional Agencies</th>
                  <th>Budget Freelancers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Communication</strong></td>
                  <td className={styles.highlightCol}>Direct WhatsApp with the actual developer</td>
                  <td>Account managers &amp; delayed email tickets</td>
                  <td>Often inconsistent, uncommunicative</td>
                </tr>
                <tr>
                  <td><strong>Turnaround Time</strong></td>
                  <td className={styles.highlightCol}>7 to 14 working days</td>
                  <td>6 to 12 weeks</td>
                  <td>Unpredictable delays</td>
                </tr>
                <tr>
                  <td><strong>Technology</strong></td>
                  <td className={styles.highlightCol}>Custom Next.js &amp; React (Super fast &amp; secure)</td>
                  <td>Proprietary CMS or bloated WordPress</td>
                  <td>Premade themes with security bugs</td>
                </tr>
                <tr>
                  <td><strong>Pricing</strong></td>
                  <td className={styles.highlightCol}>Transparent, starting from ₹14,999</td>
                  <td>₹80,000 to ₹3,00,000+</td>
                  <td>Cheap upfront, expensive rework</td>
                </tr>
                <tr>
                  <td><strong>Asset Ownership</strong></td>
                  <td className={styles.highlightCol}>100% Client Ownership</td>
                  <td>Often retain code rights or host on lock-in</td>
                  <td>Frequently lose access or credentials</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection />
    </main>
  );
}

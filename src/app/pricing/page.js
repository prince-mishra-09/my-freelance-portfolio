import PricingSection from '@/components/PricingSection';
import CtaSection from '@/components/CtaSection';
import { pricingFaqs } from '@/data/pricing';
import { ShieldIcon, ZapIcon, WhatsAppIcon, FileTextIcon } from '@/components/Icons';
import styles from './page.module.css';

export const metadata = {
  title: 'Transparent Pricing & Packages | Xwaked',
  description: 'Fixed-scope, transparent website pricing in Indian Rupees (₹). No hidden monthly charges, fast delivery, and direct collaboration with the developer.',
  openGraph: {
    title: 'Transparent Pricing & Packages | Xwaked',
    description: 'Fixed-scope, transparent website pricing in Indian Rupees (₹). No hidden monthly charges, fast delivery, and direct collaboration with the developer.',
    url: 'https://xwaked.com/pricing',
  }
};

export default function PricingPage() {
  return (
    <main className={styles.pricingPage}>
      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className={`container ${styles.headerContainer}`}>
          <span className={styles.eyebrow}>Pricing & Investment</span>
          <h1 className={styles.title}>Simple, honest packages.<br />In Indian Rupees (₹).</h1>
          <p className={styles.subtitle}>
            Most Indian web agencies either hide their pricing or surprise you with unexpected renewal fees later. At XWAKED, you get clear project deliverables, guaranteed delivery dates, and full code ownership from day one.
          </p>
        </div>
      </header>

      {/* Main Pricing Cards Component */}
      <div className={styles.sectionWrapper}>
        <PricingSection showTitle={false} showFaqLink={false} />
      </div>

      {/* Trust & Guarantee Grid */}
      <section className={styles.guaranteeSection}>
        <div className={`container ${styles.guaranteeContainer}`}>
          <div className={styles.guaranteeHeader}>
            <h2 className={styles.guaranteeTitle}>The XWAKED Client Commitment</h2>
            <p className={styles.guaranteeSubtitle}>What every client can reliably expect on every single engagement.</p>
          </div>

          <div className={styles.guaranteeGrid}>
            <div className={styles.guaranteeCard}>
              <div className={styles.guaranteeIcon}>
                <ShieldIcon size={26} />
              </div>
              <h3 className={styles.guaranteeCardTitle}>100% Asset Ownership</h3>
              <p className={styles.guaranteeCardText}>
                Your domain, hosting accounts, code repository, and design files belong to you. We never hold your business digital presence hostage.
              </p>
            </div>

            <div className={styles.guaranteeCard}>
              <div className={styles.guaranteeIcon}>
                <ZapIcon size={26} />
              </div>
              <h3 className={styles.guaranteeCardTitle}>Under 1.5s Mobile Speed</h3>
              <p className={styles.guaranteeCardText}>
                We build on modern Next.js and performant modern web stacks. No bloated WordPress themes, no laggy plugins, and zero mobile frustration for your clients.
              </p>
            </div>

            <div className={styles.guaranteeCard}>
              <div className={styles.guaranteeIcon}>
                <WhatsAppIcon size={26} />
              </div>
              <h3 className={styles.guaranteeCardTitle}>Direct WhatsApp Contact</h3>
              <p className={styles.guaranteeCardText}>
                You work directly with the founder and developer (Prince Mishra). No junior account reps, no frustrating ticket queues, and no lost context.
              </p>
            </div>

            <div className={styles.guaranteeCard}>
              <div className={styles.guaranteeIcon}>
                <FileTextIcon size={26} />
              </div>
              <h3 className={styles.guaranteeCardTitle}>Transparent 50/50 Milestones</h3>
              <p className={styles.guaranteeCardText}>
                Pay 50% advance to start the project, and the remaining 50% only after you have reviewed and approved the website before go-live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className={styles.faqSection}>
        <div className={`container ${styles.faqContainer}`}>
          <div className={styles.faqHeader}>
            <span className={styles.faqEyebrow}>Frequently Asked Questions</span>
            <h2 className={styles.faqTitle}>Everything you need to know about pricing & deliverables</h2>
          </div>

          <div className={styles.faqList}>
            {pricingFaqs.map((faq, idx) => (
              <div key={idx} className={styles.faqItem}>
                <h3 className={styles.faqQuestion}>
                  <span className={styles.faqNum}>0{idx + 1}.</span> {faq.question}
                </h3>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CtaSection />
    </main>
  );
}

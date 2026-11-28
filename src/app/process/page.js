import Link from 'next/link';
import CtaSection from '@/components/CtaSection';
import { 
  CompassIcon, 
  LayersIcon, 
  PaletteIcon, 
  CodeIcon, 
  RocketIcon, 
  CameraIcon, 
  GlobeIcon, 
  CheckIcon,
  WhatsAppIcon 
} from '@/components/Icons';
import styles from './page.module.css';

export const metadata = {
  title: 'Our Working Process | Xwaked',
  description: 'How we take a project from concept to live website in 7 to 14 days. Transparent milestones, zero guesswork, and direct collaboration with Prince Mishra.',
  openGraph: {
    title: 'Our Working Process | Xwaked',
    description: 'How we take a project from concept to live website in 7 to 14 days. Transparent milestones, zero guesswork, and direct collaboration with Prince Mishra.',
    url: 'https://xwaked.com/process',
  }
};

const processStages = [
  {
    step: "01",
    title: "Discovery & Alignment",
    duration: "Day 1 – 2",
    icon: CompassIcon,
    tagline: "Understanding who your customers are and what the website must accomplish.",
    description: "We start with a quick 15-minute discovery call or direct WhatsApp conversation. We define your primary business goal (getting WhatsApp inquiries, clinic bookings, showroom visits, or corporate credibility), identify your competitors, and outline the exact page structure.",
    clientAction: "Share your business logo, existing site link (if any), and rough service descriptions.",
    deliverable: "Project Scope Document, Sitemap, and 50% initial milestone invoice."
  },
  {
    step: "02",
    title: "Content & Architecture",
    duration: "Day 3 – 5",
    icon: LayersIcon,
    tagline: "Planning the content hierarchy and conversion paths before polishing visuals.",
    description: "Good design cannot rescue confusing copy. We structure each page so visitors immediately understand what you do, why they should trust you, and what action to take next. We ensure simple, customer-friendly English without intimidating technical jargon.",
    clientAction: "Review and approve the headline messaging, service lists, and contact options.",
    deliverable: "Page-by-page wireframe structure and copywriting review."
  },
  {
    step: "03",
    title: "Visual Design System",
    duration: "Day 6 – 8",
    icon: PaletteIcon,
    tagline: "Crafting a bespoke, premium aesthetic tailored to your industry.",
    description: "No generic templates or cookie-cutter builders. We design high-contrast typography, restrained color palettes, responsive layouts, and interactive elements that make your business look established and worth paying for.",
    clientAction: "Review interactive desktop & mobile Figma/live staging mockups and share feedback.",
    deliverable: "Complete visual design system with revision round."
  },
  {
    step: "04",
    title: "High-Speed Development",
    duration: "Day 9 – 12",
    icon: CodeIcon,
    tagline: "Engineering a fast, responsive website using modern Next.js technology.",
    description: "We code the approved designs into a fast, accessible Next.js website. We optimize images (WebP format), wire up the contact form with instant email alerts, test Indian mobile screens, and integrate WhatsApp quick-chat buttons.",
    clientAction: "Explore the private live staging link on your personal phone and computer.",
    deliverable: "Fully interactive staging website ready for testing."
  },
  {
    step: "05",
    title: "Testing, Launch & Handoff",
    duration: "Day 13 – 14",
    icon: RocketIcon,
    tagline: "Setting up domain DNS, SEO indexing, and handing over 100% ownership.",
    description: "We configure domain DNS records, verify SSL certificate security, register the site with Google Search Console, test form submissions, and deploy to global CDN. Once launched and approved, the remaining 50% milestone is settled.",
    clientAction: "Final approval, domain DNS access, and remaining milestone payment.",
    deliverable: "Live website, Google indexing, 100% code ownership, and 30-day support period."
  }
];

export default function ProcessPage() {
  return (
    <main className={styles.processPage}>
      {/* Header */}
      <header className={styles.pageHeader}>
        <div className={`container ${styles.headerContainer}`}>
          <div className={styles.eyebrowBadge}>The Working Methodology</div>
          <h1 className={styles.title}>A simple, transparent process.<br />Zero mystery.</h1>
          <p className={styles.subtitle}>
            You should never have to wonder what is happening with your project. Here is the step-by-step roadmap from our first message to live website launch.
          </p>

          <div className={styles.headerPills}>
            <span className={styles.pillItem}>
              <CheckIcon size={14} className={styles.pillIcon} />
              <span>7–14 Day Delivery</span>
            </span>
            <span className={styles.pillItem}>
              <CheckIcon size={14} className={styles.pillIcon} />
              <span>50/50 Milestone Payments</span>
            </span>
            <span className={styles.pillItem}>
              <CheckIcon size={14} className={styles.pillIcon} />
              <span>Direct WhatsApp Access</span>
            </span>
          </div>
        </div>
      </header>

      {/* Process Stages */}
      <section className={styles.stagesSection}>
        <div className={`container ${styles.stagesContainer}`}>
          {processStages.map((stage) => {
            const StageIcon = stage.icon;
            return (
              <div key={stage.step} className={styles.stageCard}>
                
                <div className={styles.stageTop}>
                  <div className={styles.badgeGroup}>
                    <span className={styles.stageNumber}>{stage.step}</span>
                    <span className={styles.durationPill}>{stage.duration}</span>
                  </div>
                  <div className={styles.iconCircle}>
                    <StageIcon size={20} />
                  </div>
                </div>

                <div className={styles.stageTitleGroup}>
                  <h2 className={styles.stageTitle}>{stage.title}</h2>
                  <p className={styles.stageTagline}>{stage.tagline}</p>
                </div>

                <p className={styles.stageDescription}>{stage.description}</p>
                
                <div className={styles.twoColumnGrid}>
                  <div className={styles.colCard}>
                    <div className={styles.colHeader}>
                      <span className={styles.colDot}></span>
                      <span className={styles.colLabel}>Client Input</span>
                    </div>
                    <p className={styles.colText}>{stage.clientAction}</p>
                  </div>

                  <div className={`${styles.colCard} ${styles.colCardDeliverable}`}>
                    <div className={styles.colHeader}>
                      <CheckIcon size={14} className={styles.colCheckIcon} />
                      <span className={styles.colLabel}>What You Receive</span>
                    </div>
                    <p className={styles.colText}>{stage.deliverable}</p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Client Preparation Guide */}
      <section className={styles.prepSection}>
        <div className={`container ${styles.prepContainer}`}>
          <div className={styles.prepHeader}>
            <div className={styles.prepEyebrow}>Preparation Checklist</div>
            <h2>What to prepare before we begin</h2>
            <p>Don&apos;t worry if you don&apos;t have everything ready. We help guide you through every item:</p>
          </div>

          <div className={styles.prepGrid}>
            <div className={styles.prepItem}>
              <div className={styles.prepIconBox}>
                <PaletteIcon size={22} />
              </div>
              <h3>Logo &amp; Brand Colors</h3>
              <p>Vector file (SVG/AI) or high-res PNG logo. If you don&apos;t have one, we can create clean typographic branding.</p>
            </div>

            <div className={styles.prepItem}>
              <div className={styles.prepIconBox}>
                <CameraIcon size={22} />
              </div>
              <h3>Real Photos or Work Samples</h3>
              <p>Photos of your clinic, showroom, products, or team. Authentic smartphone photos always beat generic stock photos.</p>
            </div>

            <div className={styles.prepItem}>
              <div className={styles.prepIconBox}>
                <LayersIcon size={22} />
              </div>
              <h3>List of Services &amp; Pricing</h3>
              <p>Key treatments, services, or product categories you want to highlight for prospective customers.</p>
            </div>

            <div className={styles.prepItem}>
              <div className={styles.prepIconBox}>
                <GlobeIcon size={22} />
              </div>
              <h3>Domain &amp; Contact Details</h3>
              <p>Existing domain login (or desired domain name), business WhatsApp number, and clinic/office address.</p>
            </div>
          </div>

          <div className={styles.prepFooterAction}>
            <p>Have questions about how your specific project fits this timeline?</p>
            <a 
              href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I%20have%20a%20question%20about%20the%20working%20process%20and%20timeline"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.prepWhatsAppBtn}
            >
              <WhatsAppIcon size={18} />
              <span>Ask Prince on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaSection />
    </main>
  );
}

import Link from 'next/link';
import CtaSection from '@/components/CtaSection';
import { CheckIcon } from '@/components/Icons';
import styles from './page.module.css';

export const metadata = {
  title: 'Web Design & Development Services | Xwaked',
  description: 'Custom, high-converting websites designed specifically for Indian clinics, professional firms, retail showrooms and premium businesses.',
  openGraph: {
    title: 'Web Design & Development Services | Xwaked',
    description: 'Custom, high-converting websites designed specifically for Indian clinics, professional firms, retail showrooms and premium businesses.',
    url: 'https://xwaked.com/services',
  }
};

const serviceOfferings = [
  {
    id: "business",
    badge: "For Professional Firms & Consultancies",
    title: "Corporate & CA Firm Websites",
    headline: "Websites that make corporate clients trust your expertise before the first meeting.",
    problem: "Most accounting, consulting, and advisory websites in India look like generic 2010 templates. They fail to communicate the real-world stature and credibility of the partners, leading high-value clients to question their professionalism.",
    solution: "We build authoritative, editorial websites with strong typography, structured service pillars, team credentials, and clear enquiry paths.",
    deliverables: [
      "Custom responsive design (Desktop, Tablet, Mobile)",
      "Clear service architecture (Taxation, Audit, Advisory, Compliance)",
      "Partner profiles and firm credibility proof",
      "Direct WhatsApp and smart lead qualification forms",
      "Fast page load (<1.5s) and enterprise-grade SEO structure"
    ],
    whoItsFor: "Chartered Accountants, Financial Planners, Legal Firms, Management Consultants, and B2B Agencies.",
    timeline: "7 – 10 Working Days",
    exampleLink: "/work/taxpex",
    exampleText: "See Taxpex Case Study →",
    pricingHint: "Starting from ₹14,999"
  },
  {
    id: "clinic",
    badge: "For Doctors & Healthcare Centers",
    title: "Clinic & Hospital Websites",
    headline: "Build patient trust, explain treatments, and enable 1-tap WhatsApp appointments.",
    problem: "Patients seeking healthcare are anxious. If a clinic's website is cluttered, slow, or lacks clear doctor credentials and timings, they immediately bounce to another hospital or rely only on third-party aggregators.",
    solution: "We design calm, reassuring healthcare websites focused on patient clarity, department guides, doctor qualifications, location maps, and direct appointment booking.",
    deliverables: [
      "Specialty & treatment breakdown with simple patient-friendly copy",
      "Doctor biographies, degrees, and verified hospital affiliations",
      "1-tap 'Book via WhatsApp' and clinic phone calling buttons",
      "Interactive Google Maps and clinic operating hours",
      "Mobile-optimized performance for urgent patient lookups"
    ],
    whoItsFor: "Independent Clinics, Multi-Specialty Hospitals, Dental Centers, Orthopedic Clinics, and Diagnostic Labs.",
    timeline: "7 – 12 Working Days",
    exampleLink: "/work/jk-hospital",
    exampleText: "See JK Hospital Case Study →",
    pricingHint: "Starting from ₹14,999"
  },
  {
    id: "showroom",
    badge: "For Showrooms & Retail Dealers",
    title: "Showroom & Product Showcase Websites",
    headline: "Turn digital discovery into physical showroom footfall and bulk WhatsApp enquiries.",
    problem: "Retailers dealing in tiles, marble, sanitaryware, lighting, or furniture lose out when potential clients cannot easily browse collections or check finishes online before visiting the showroom.",
    solution: "We build product-led digital showcases where architects, interior designers, and homeowners can discover finishes, view high-res installation photos, and enquire directly on WhatsApp for quotes.",
    deliverables: [
      "Filterable catalog categorized by collection, room, and finish",
      "High-resolution image gallery optimized for fast mobile loading",
      "'Enquire for Price on WhatsApp' button on every product item",
      "Showroom address, Google directions, and virtual tour embedding",
      "Architect & interior designer trade inquiry form"
    ],
    whoItsFor: "Tile & Sanitaryware Showrooms, Marble Yards, Furniture Studios, Lighting Galleries, and Optical Boutiques.",
    timeline: "10 – 14 Working Days",
    exampleLink: "/work/tiles-shop",
    exampleText: "See Tiles Shop Case Study →",
    pricingHint: "Starting from ₹29,999"
  },
  {
    id: "ecommerce",
    badge: "For Direct-to-Consumer Brands",
    title: "E-Commerce & Digital Storefronts",
    headline: "Fast, sleek product stores engineered for high checkout conversion.",
    problem: "Heavy Shopify or WooCommerce setups often suffer from slow mobile load times, broken layouts on budget Android phones, and high drop-offs at checkout.",
    solution: "We develop ultra-fast storefronts using Next.js with clean product navigation, seamless Indian payment gateway integrations (Razorpay / Cashfree), and instant WhatsApp ordering options.",
    deliverables: [
      "Product discovery, variant selector, and high-speed search",
      "Razorpay / Cashfree Indian payment gateway integration",
      "WhatsApp 'Order / Verify via WhatsApp' flow",
      "Automated order confirmation email and SMS / WhatsApp alerts",
      "Speed optimized for 3G/4G Indian mobile networks"
    ],
    whoItsFor: "Eyewear brands, boutique fashion labels, specialty food brands, and niche product makers.",
    timeline: "2 – 4 Weeks",
    exampleLink: "/work/luckoptic",
    exampleText: "See LuckOptic Case Study →",
    pricingHint: "Starting from ₹49,999"
  },
  {
    id: "redesign",
    badge: "For Existing Businesses",
    title: "Website Redesign & Conversion Overhaul",
    headline: "Transform an outdated, zero-enquiry website into an active business asset.",
    problem: "Your business has grown, but your website was built years ago. It loads slowly, looks broken on modern smartphones, and generates zero meaningful customer leads.",
    solution: "We conduct a complete UX and messaging audit, rewrite confusing technical copy into benefit-driven language, and rebuild the site on a high-speed modern stack.",
    deliverables: [
      "Full audit of what is currently hurting your conversion rate",
      "Complete visual modernization and brand elevation",
      "Preservation of existing Google SEO rankings with clean 301 redirects",
      "Addition of prominent trust indicators, reviews, and clear CTAs",
      "Zero downtime during transition"
    ],
    whoItsFor: "Any business whose existing website no longer represents the real quality of their work.",
    timeline: "7 – 14 Working Days",
    exampleLink: "/contact",
    exampleText: "Request Website Audit & Redesign →",
    pricingHint: "Custom based on current site"
  }
];

export default function ServicesPage() {
  return (
    <main className={styles.servicesPage}>
      {/* Header */}
      <header className={styles.pageHeader}>
        <div className={`container ${styles.headerContainer}`}>
          <span className={styles.eyebrow}>Tailored Solutions</span>
          <h1 className={styles.title}>What I build for Indian businesses.</h1>
          <p className={styles.subtitle}>
            A website shouldn&apos;t just be a digital business card. It must solve a specific business problem: earn immediate trust, explain your services clearly, and make it effortless for customers to contact you.
          </p>
        </div>
      </header>

      {/* Services Breakdown List */}
      <section className={styles.servicesSection}>
        <div className={`container ${styles.servicesContainer}`}>
          {serviceOfferings.map((svc, idx) => (
            <article key={svc.id} className={styles.serviceCard} id={svc.id}>
              
              <div className={styles.cardHeader}>
                <div className={styles.headerTop}>
                  <span className={styles.serviceNumber}>0{idx + 1}</span>
                  <span className={styles.badge}>{svc.badge}</span>
                </div>
                <h2 className={styles.serviceTitle}>{svc.title}</h2>
                <p className={styles.serviceHeadline}>{svc.headline}</p>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.problemSolutionGrid}>
                  <div className={styles.problemBox}>
                    <h3 className={styles.subHeading}>The Common Problem</h3>
                    <p className={styles.bodyText}>{svc.problem}</p>
                  </div>
                  <div className={styles.solutionBox}>
                    <h3 className={styles.subHeading}>The XWAKED Approach</h3>
                    <p className={styles.bodyText}>{svc.solution}</p>
                  </div>
                </div>

                <div className={styles.deliverablesSection}>
                  <h3 className={styles.subHeading}>What You Receive:</h3>
                  <ul className={styles.deliverablesList}>
                    {svc.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className={styles.deliverableItem}>
                        <CheckIcon size={15} className={styles.check} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.metaInfo}>
                    <div className={styles.metaBit}>
                      <span className={styles.metaLabel}>Ideal For:</span>
                      <span className={styles.metaValue}>{svc.whoItsFor}</span>
                    </div>
                    <div className={styles.metaBit}>
                      <span className={styles.metaLabel}>Typical Timeline:</span>
                      <span className={styles.metaValue}>{svc.timeline}</span>
                    </div>
                  </div>

                  <div className={styles.actionGroup}>
                    <Link href="/contact" className="btn-primary btn-accent">
                      Start This Project &rarr;
                    </Link>
                    {svc.exampleLink && (
                      <Link href={svc.exampleLink} className={styles.exampleLink}>
                        {svc.exampleText}
                      </Link>
                    )}
                  </div>
                </div>

              </div>

            </article>
          ))}
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className={styles.pricingTeaser}>
        <div className={`container ${styles.teaserContainer}`}>
          <div className={styles.teaserText}>
            <h2>Looking for transparent packages & prices?</h2>
            <p>Every tier is detailed in Indian Rupees (₹) with inclusions, exclusions, and revision policies.</p>
          </div>
          <Link href="/pricing" className={styles.teaserBtn}>
            Explore All Pricing Packages &rarr;
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <CtaSection />
    </main>
  );
}

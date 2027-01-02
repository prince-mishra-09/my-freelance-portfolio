import Link from 'next/link';
import Section from './Section';
import styles from './ServicesSection.module.css';

const services = [
  {
    num: "01",
    id: "business",
    title: "Corporate & CA Firm Websites",
    description: "For accounting firms, consultants, legal advisors and B2B services that need to earn client trust before the first call.",
    href: "/services#business"
  },
  {
    num: "02",
    id: "clinic",
    title: "Clinic, Dental & Healthcare Websites",
    description: "For dentists, clinics and hospitals where patient trust, clear doctor credentials and 1-tap WhatsApp booking matter most.",
    href: "/services#clinic"
  },
  {
    num: "03",
    id: "showroom",
    title: "Showroom & Retail Showcase",
    description: "For tile, marble, sanitaryware, optical and furniture showrooms wanting digital catalog discovery that drives showroom footfall.",
    href: "/services#showroom"
  },
  {
    num: "04",
    id: "ecommerce",
    title: "E-Commerce & Interactive 3D Stores",
    description: "For modern fashion & D2C brands wanting ultra-fast storefronts, interactive 3D previews, smooth checkout, and WhatsApp order flow.",
    href: "/services#ecommerce"
  },
  {
    num: "05",
    id: "hospitality",
    title: "Restaurant & Hospitality Websites",
    description: "For fine-dining restaurants, cafés and gourmet kitchens needing appetite-first visuals, table reservations, and direct online orders.",
    href: "/work/gourmet-noir"
  },
  {
    num: "06",
    id: "app-development",
    title: "Mobile App & Delivery Ecosystems",
    description: "For startups & local brands needing connected Customer Apps, Partner KDS dashboards, live GPS tracking, and Web Admin Hubs.",
    href: "/work/city-express"
  },
  {
    num: "07",
    id: "redesign",
    title: "Website Redesign & Conversion Overhaul",
    description: "For established businesses whose current website is slow, outdated, looks broken on smartphones, or brings zero enquiries.",
    href: "/services#redesign"
  }
];

export default function ServicesSection() {
  return (
    <Section id="services" className={styles.servicesSection}>
      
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
          Tailored Solutions
        </div>
        <h2 className={styles.title}>What I build for <span className="brand-highlight">Indian businesses</span><span className="brand-dot">.</span></h2>
        <p className={styles.subtitle}>
          From a first credible presence to a high-converting digital storefront, every website is engineered around your specific industry, your buyers, and the action that matters most.
        </p>
      </div>

      <div className={styles.servicesList}>
        {services.map((service, idx) => (
          <Link key={idx} href={service.href} className={styles.serviceRow}>
            <div className={styles.rowLeft}>
              <span className={styles.number}>{service.num}</span>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
            </div>
            
            <div className={styles.rowRight}>
              <p className={styles.serviceDescription}>{service.description}</p>
              <div className={styles.arrowContainer}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.arrow}>
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <div className={styles.hoverIndicator}></div>
          </Link>
        ))}
      </div>

      <div className={styles.footer}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <p className={styles.footerText}>Not sure which solution fits your business?</p>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Transparent fixed packages starting from ₹14,999.
          </span>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Link href="/services" className={styles.footerCta}>
            View full service deliverables &rarr;
          </Link>
          <Link href="/pricing" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Compare pricing packages &rarr;
          </Link>
        </div>
      </div>

    </Section>
  );
}

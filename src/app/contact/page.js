import ContactForm from '@/components/ContactForm';
import { ZapIcon, HandshakeIcon, ShieldIcon, WhatsAppIcon, MailIcon } from '@/components/Icons';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact & Project Inquiries — Xwaked',
  description: 'Discuss your website project directly with Prince Mishra. Transparent quotes, direct WhatsApp communication, and zero agency middlemen.',
  openGraph: {
    title: 'Contact & Project Inquiries — Xwaked',
    description: 'Discuss your website project directly with Prince Mishra. Transparent quotes, direct WhatsApp communication, and zero agency middlemen.',
    url: 'https://xwaked.com/contact',
  }
};

export default function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <div className={`container ${styles.layout}`}>
        
        {/* Left Column: Heading & Context */}
        <div className={styles.sidebar}>
          <span className={styles.directTitle} style={{ color: 'var(--accent-color)' }}>Direct Collaboration</span>
          <h1 className={styles.heading}>Tell me what you&apos;re building.</h1>
          <p className={styles.supportingCopy}>
            Whether you need a new clinic website, a showroom catalog, or a complete firm redesign — a few details are enough to get started. I&apos;ll help you figure out the leanest, most effective approach.
          </p>

          <div className={styles.trustBadges}>
            <div className={styles.badgeItem}>
              <span className={styles.badgeIcon}>
                <ZapIcon size={18} />
              </span>
              <div>
                <strong>Quick Turnaround</strong>
                <p>Initial response &amp; WhatsApp quote within 4–6 business hours.</p>
              </div>
            </div>
            <div className={styles.badgeItem}>
              <span className={styles.badgeIcon}>
                <HandshakeIcon size={18} />
              </span>
              <div>
                <strong>No Middlemen</strong>
                <p>Direct conversation with Prince Mishra (Designer &amp; Developer).</p>
              </div>
            </div>
            <div className={styles.badgeItem}>
              <span className={styles.badgeIcon}>
                <ShieldIcon size={18} />
              </span>
              <div>
                <strong>Zero Pressure</strong>
                <p>Honest advice on whether you even need a redesign right now.</p>
              </div>
            </div>
          </div>
          
          <div className={styles.directContact}>
            <p className={styles.directTitle}>Direct Contact Channels</p>
            <ul className={styles.contactLinks}>
              <li>
                <a 
                  href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20interested%20in%20discussing%20a%20website%20project%20with%20Xwaked!" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.whatsAppLink}
                >
                  <span className={styles.channelIcon}>
                    <WhatsAppIcon size={18} />
                  </span>
                  <span>WhatsApp: +91 98893 38352</span>
                  <span className={styles.channelArrow}>&rarr;</span>
                </a>
              </li>
              <li>
                <a href="mailto:mrprimi91@gmail.com" className={styles.emailLink}>
                  <span className={styles.channelIcon}>
                    <MailIcon size={18} />
                  </span>
                  <span>Email: mrprimi91@gmail.com</span>
                  <span className={styles.channelArrow}>&rarr;</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: High-Converting Form */}
        <div className={styles.formArea}>
          <ContactForm />
        </div>

      </div>
    </div>
  );
}

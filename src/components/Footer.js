import Link from "next/link";
import { WhatsAppIcon, MailIcon, PhoneIcon } from "./Icons";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerTop}>
          
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>XWAKED</Link>
            <p className={styles.tagline}>
              High-trust web design & development for Indian clinics, professional firms, showrooms, and modern businesses.
            </p>
            <div className={styles.locationTag}>
              <span>Founded by Prince Mishra · India</span>
            </div>
          </div>

          <div className={styles.links}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Navigation</h4>
              <ul>
                <li><Link href="/work">Selected Work</Link></li>
                <li><Link href="/services">Services Hub</Link></li>
                <li><Link href="/pricing">Pricing & Packages (₹)</Link></li>
                <li><Link href="/process">How We Work</Link></li>
                <li><Link href="/about">About Prince Mishra</Link></li>
                <li><Link href="/contact">Start a Project</Link></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Direct Channels</h4>
              <ul>
                <li>
                  <a 
                    href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20interested%20in%20starting%20a%20project%20with%20Xwaked!" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={styles.whatsAppLink}
                  >
                    <WhatsAppIcon size={16} style={{ marginRight: '6px' }} />
                    <span>WhatsApp (+91 98893 38352)</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:mrprimi91@gmail.com" className={styles.channelLink}>
                    <MailIcon size={16} style={{ marginRight: '6px' }} />
                    <span>Email (mrprimi91@gmail.com)</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+919889338352" className={styles.channelLink}>
                    <PhoneIcon size={16} style={{ marginRight: '6px' }} />
                    <span>Call (+91 98893 38352)</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Trust & Legal</h4>
              <ul>
                <li><Link href="/pricing#guarantee">Client Commitment</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} XWAKED. Designed & Developed by Prince Mishra. All rights reserved.
          </p>
          <p className={styles.bottomNote}>
            Fast Next.js Engineering · 100% Client Asset Ownership
          </p>
        </div>
      </div>
    </footer>
  );
}

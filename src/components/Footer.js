import Link from "next/link";
import { WhatsAppIcon, MailIcon, PhoneIcon, InstagramIcon, FacebookIcon } from "./Icons";
import XwakedLogo from "./XwakedLogo";
import styles from "./Footer.module.css";

const SOCIAL_LINKS = {
  whatsapp: "https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20interested%20in%20starting%20a%20project%20with%20Xwaked!",
  instagram: "https://www.instagram.com/az.xwaked",
  facebook: "https://www.facebook.com/profile.php?id=61598239775926",
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        {/* Top Brand Callout Strip */}
        <div className={styles.footerCtaStrip}>
          <div className={styles.footerCtaText}>
            <span className={styles.footerCtaEyebrow}>Ready to Build?</span>
            <p className={styles.footerCtaTitle}>
              Let&apos;s turn your business into a high-trust digital brand<span className={styles.limeDot}>.</span>
            </p>
          </div>
          <div className={styles.footerCtaActions}>
            <Link href="/contact" className={styles.footerPrimaryBtn}>
              Start a Project &rarr;
            </Link>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerSecondaryBtn}
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className={styles.footerTop}>
          
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="xwaked Home">
              <XwakedLogo variant="dark" size="lg" showBadge />
            </Link>
            <p className={styles.tagline}>
              High-trust web design, interactive 3D storefronts &amp; app development for clinics, restaurants, firms, and modern businesses across India.
            </p>
            <div className={styles.locationTag}>
              <span className={styles.statusDot} aria-hidden="true"></span>
              <span>Founded by Prince Mishra · India</span>
            </div>

            {/* Social Icons Row */}
            <div className={styles.socialRow} aria-label="Social media profiles">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Follow xwaked on Instagram"
                title="Instagram · @az.xwaked"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Follow xwaked on Facebook"
                title="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.socialWhatsApp}`}
                aria-label="Chat with xwaked on WhatsApp"
                title="WhatsApp · +91 98893 38352"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <div className={styles.links}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Navigation</h4>
              <ul>
                <li><Link href="/work">Selected Work</Link></li>
                <li><Link href="/services">Services Hub</Link></li>
                <li><Link href="/pricing">Pricing &amp; Packages (₹)</Link></li>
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
                    href={SOCIAL_LINKS.whatsapp}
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
              <h4 className={styles.columnTitle}>Follow &amp; Legal</h4>
              <ul>
                <li>
                  <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className={styles.channelLink}>
                    <InstagramIcon size={15} style={{ marginRight: '6px' }} />
                    <span>Instagram (@az.xwaked)</span>
                  </a>
                </li>
                <li>
                  <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className={styles.channelLink}>
                    <FacebookIcon size={15} style={{ marginRight: '6px' }} />
                    <span>Facebook</span>
                  </a>
                </li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} xwaked<span className={styles.limeDot}>.</span> Designed &amp; Developed by Prince Mishra. All rights reserved.
          </p>
          <p className={styles.bottomNote}>
            Fast Next.js Engineering · 100% Client Asset Ownership
          </p>
        </div>
      </div>
    </footer>
  );
}

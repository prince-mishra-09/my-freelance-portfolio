import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Xwaked',
  description: 'How Xwaked handles and protects your personal and business inquiry data.',
};

export default function PrivacyPage() {
  return (
    <main style={{ padding: 'var(--space-12) 0 var(--space-24)', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <span style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '0.75rem', 
          fontWeight: 600, 
          textTransform: 'uppercase', 
          letterSpacing: '0.1em', 
          color: 'var(--accent-color)' 
        }}>
          Legal & Privacy
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '12px 0 24px', letterSpacing: '-0.02em' }}>
          Privacy Policy
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Last updated: November 2026 · Effective for all visitors and clients of xwaked.com
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.7', color: 'var(--text-primary)' }}>
          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>1. Overview & Commitment</h2>
            <p>
              At <strong>XWAKED</strong> (operated by Prince Mishra, independent developer), your privacy is respected completely. We do not sell, rent, trade, or distribute your personal contact information to any third-party marketing companies, brokers, or data aggregators.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>2. Information We Collect</h2>
            <p>
              When you submit a project inquiry through our contact form or contact us via WhatsApp, we collect:
            </p>
            <ul style={{ paddingLeft: '20px', listStyle: 'disc', marginTop: '8px' }}>
              <li>Your name and business name</li>
              <li>Your WhatsApp or phone number</li>
              <li>Your email address</li>
              <li>Project details, industry requirements, and budget preferences you voluntarily provide</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>3. How We Use Your Information</h2>
            <p>
              The information you submit is used solely to:
            </p>
            <ul style={{ paddingLeft: '20px', listStyle: 'disc', marginTop: '8px' }}>
              <li>Respond directly to your project inquiry and provide a realistic quotation or consultation</li>
              <li>Communicate with you regarding your website milestones, design feedback, and launch updates</li>
              <li>Issue project invoices and milestone receipts</li>
            </ul>
            <p style={{ marginTop: '8px' }}>
              We will never send unsolicited newsletter blasts, automated robocalls, or marketing spam.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>4. Data Storage & Security</h2>
            <p>
              Inquiries submitted through the website form are processed securely through Resend to a private administrative email. We implement strict safeguards to prevent unauthorized access or interception.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>5. Contact Regarding Privacy</h2>
            <p>
              If you have any questions about your data or wish to have your contact details removed from our records, contact Prince Mishra directly:
            </p>
            <p style={{ marginTop: '8px' }}>
              Email: <a href="mailto:mrprimi91@gmail.com" style={{ textDecoration: 'underline', color: 'var(--accent-color)' }}>mrprimi91@gmail.com</a><br />
              WhatsApp: <a href="https://wa.me/919889338352" style={{ textDecoration: 'underline', color: 'var(--accent-color)' }}>+91 98893 38352</a>
            </p>
          </section>

          <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }}>
            <Link href="/" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              &larr; Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

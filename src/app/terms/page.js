import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service | Xwaked',
  description: 'Terms of service, milestone agreements, and code ownership policies for Xwaked clients.',
};

export default function TermsPage() {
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
          Client Agreement
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '12px 0 24px', letterSpacing: '-0.02em' }}>
          Terms of Service
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Clear, straightforward terms outlining project deliverables, milestone payments, and asset ownership.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.7', color: 'var(--text-primary)' }}>
          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>1. Project Scope & Estimates</h2>
            <p>
              Each project begins with a clearly defined scope of work detailing page count, required integrations, design deliverables, and estimated launch date. Any substantial scope additions requested during development will be discussed transparently before execution.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>2. Payment Milestone Structure</h2>
            <p>
              Unless otherwise agreed in writing, projects adhere to a 50-50 milestone schedule:
            </p>
            <ul style={{ paddingLeft: '20px', listStyle: 'disc', marginTop: '8px' }}>
              <li><strong>50% Initial Advance:</strong> Required to schedule the project, initiate research, copy structure, and design wireframes.</li>
              <li><strong>50% Final Milestone:</strong> Payable upon client review, staging site approval, and prior to final live deployment on the client&apos;s custom domain.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>3. 100% Asset & Code Ownership</h2>
            <p>
              Upon receipt of final milestone payment, full ownership of all custom code, design layouts, and digital assets transitions entirely to the client. We do not charge recurring software licenses to maintain your website code.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>4. Third-Party Costs (Domains & Cloud Hosting)</h2>
            <p>
              Domain registration (e.g. GoDaddy/Namecheap) and third-party SaaS tools (e.g. specialized paid APIs or high-tier cloud hosting) are paid directly by the client to ensure the accounts remain permanently registered under the client&apos;s legal name.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>5. Revisions & Post-Launch Support</h2>
            <p>
              Every package includes defined rounds of design revisions during the staging phase. Once launched, every project includes complimentary technical support (14 to 60 days depending on the package tier) covering bug fixes, browser compatibility checks, and minor adjustments.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>6. Questions & Clarifications</h2>
            <p>
              For any questions regarding these terms, reach out directly:
            </p>
            <p style={{ marginTop: '8px' }}>
              Prince Mishra · Founder & Lead Developer<br />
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

"use client";

import { useState } from 'react';
import Link from 'next/link';
import Section from './Section';
import { WhatsAppIcon } from './Icons';
import styles from './FaqSection.module.css';

const faqs = [
  {
    num: "01",
    question: "How much does a custom business website cost?",
    answer: "Our fixed-scope packages start from ₹14,999 for independent clinics and professional practices, and ₹29,999 for full multi-page firm websites. For product showrooms and custom e-commerce stores, custom quotes start around ₹49,999. Visit our Pricing page for full deliverable breakdowns."
  },
  {
    num: "02",
    question: "Do I get full ownership of my domain, hosting, and code?",
    answer: "Yes, 100%. We believe your business digital assets should belong exclusively to you. Your domain is registered under your name, and you receive the full code repository. We never hold your website hostage or force lock-in contracts."
  },
  {
    num: "03",
    question: "How fast can you build and launch my website?",
    answer: "A standard Starter website is typically delivered within 5 to 7 working days. Comprehensive multi-page firm and showroom websites take 10 to 14 working days. E-commerce projects typically take 3 to 4 weeks depending on catalog volume."
  },
  {
    num: "04",
    question: "Will the website work fast on Indian mobile networks (4G/5G)?",
    answer: "Absolutely. Over 85% of Indian visitors will access your website on mobile devices. We build with modern Next.js and optimize every asset with modern WebP compression, achieving mobile load times under 1.5 seconds even on modest mobile connections."
  },
  {
    num: "05",
    question: "Can prospective customers contact me directly via WhatsApp?",
    answer: "Yes! Every website we build includes 1-tap WhatsApp click-to-chat integration with custom pre-filled inquiry text, alongside structured contact forms that send instant email notifications to your inbox."
  },
  {
    num: "06",
    question: "Can you redesign my existing outdated website?",
    answer: "Yes. Many of our clients come to us because their existing website looks outdated, breaks on modern smartphones, or generates zero leads. We preserve your existing Google SEO rankings while completely modernizing the visual authority and conversion paths."
  },
  {
    num: "07",
    question: "What is your payment milestone structure?",
    answer: "We follow a straightforward 50-50 milestone structure: 50% advance to initiate the project and wireframes, and the remaining 50% only after you review, test, and approve the staging site prior to live deployment."
  },
  {
    num: "08",
    question: "Do you provide support after the website goes live?",
    answer: "Yes. Every project includes complimentary post-launch technical support (14 to 60 days depending on the package) for any bug fixes, minor text tweaks, and guidance. We also offer optional monthly maintenance retainers."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" className={styles.faqSection} background="primary">
      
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
          Clear Answers
        </div>
        <h2 className={styles.title}>Before we build, you might be wondering...</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '1.0625rem' }}>
          Straightforward answers to the most common questions Indian business owners ask us.
        </p>
      </div>

      <div className={styles.accordionContainer}>
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx} 
              className={`${styles.faqItem} ${isOpen ? styles.open : ''}`}
            >
              <button 
                className={styles.faqButton} 
                onClick={() => toggleFaq(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
                id={`faq-question-${idx}`}
              >
                <div className={styles.questionWrapper}>
                  <span className={styles.number}>{faq.num}</span>
                  <span className={styles.question}>{faq.question}</span>
                </div>
                <div className={styles.iconWrapper}>
                  <svg 
                    width="20" height="20" viewBox="0 0 24 24" 
                    fill="none" xmlns="http://www.w3.org/2000/svg" 
                    className={styles.icon}
                  >
                    <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
              
              <div 
                id={`faq-answer-${idx}`}
                className={styles.answerWrapper}
                role="region"
                aria-labelledby={`faq-question-${idx}`}
              >
                <div className={styles.answerInner}>
                  <p className={styles.answerText}>{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: '12px' }}>
          Have a question that isn&apos;t answered here?
        </p>
        <a 
          href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I%20have%20a%20quick%20question%20about%20your%20website%20services"
          target="_blank"
          rel="noopener noreferrer"
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            color: '#15803D', 
            fontWeight: 600,
            textDecoration: 'underline',
            fontSize: '0.9375rem'
          }}
        >
          <WhatsAppIcon size={18} />
          <span>Ask Prince directly on WhatsApp &rarr;</span>
        </a>
      </div>

    </Section>
  );
}

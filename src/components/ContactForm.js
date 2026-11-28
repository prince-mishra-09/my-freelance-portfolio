"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ZapIcon, FileTextIcon, LockIcon, WhatsAppIcon, CheckIcon } from './Icons';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [formMode, setFormMode] = useState('quick'); // 'quick' | 'detailed'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Business Website',
    businessType: '',
    budget: '₹15k–₹30k (Growth)',
    details: '',
    honeypot: '' // Spam trap for automated bots
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const servicesList = [
    'Business Website',
    'Clinic & Healthcare Website',
    'Showroom / Retail Showcase',
    'E-Commerce & Digital Store',
    'Existing Website Redesign',
    'Custom Web Application'
  ];

  const budgetOptions = [
    '₹12k–₹18k (Starter / Basic)',
    '₹25k–₹38k (Growth / Most Popular)',
    '₹45k+ (Custom / E-Commerce)',
    'Need Advice / Custom Quote'
  ];

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your full name.';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'WhatsApp / phone number is required.';
    } else {
      // Clean up phone number to check digits
      const digits = formData.phone.replace(/[^0-9]/g, '');
      if (digits.length < 10) {
        errors.phone = 'Please enter a valid 10-digit Indian phone number.';
      }
    }

    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit inquiry.');
      }

      setIsSubmitted(true);
    } catch (err) {
      setError(
        err.message || 
        'Could not submit inquiry right now. Please reach out directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className={styles.successBox}>
        <div className={styles.successIcon}>
          <CheckIcon size={28} />
        </div>
        <h3 className={styles.successHeading}>Inquiry Received Successfully!</h3>
        <p className={styles.successMessage}>
          Thank you, <strong>{formData.name}</strong>. I&apos;ve received your project details and will review them shortly.
        </p>
        <div className={styles.successCard}>
          <p className={styles.successStep}>
            <strong>What to expect next:</strong>
          </p>
          <ul className={styles.successList}>
            <li>I will review your business type and requirements.</li>
            <li>I&apos;ll send you a brief WhatsApp or email note within 4–6 business hours.</li>
            <li>We&apos;ll schedule a quick 10-minute discovery call to finalize scope and timeline.</li>
          </ul>
        </div>
        <div className={styles.successCta}>
          <p className={styles.urgentNote}>Need an immediate answer or quotation today?</p>
          <a 
            href={`https://api.whatsapp.com/send?phone=919889338352&text=${encodeURIComponent(`Hi Prince, I just submitted an inquiry on your site for ${formData.service}. Looking forward to discussing!`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.successWhatsAppBtn}
          >
            <WhatsAppIcon size={18} style={{ marginRight: '6px' }} />
            <span>Chat directly on WhatsApp &rarr;</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formCard}>
      {/* Tab Switcher */}
      <div className={styles.tabHeader}>
        <button
          type="button"
          className={`${styles.tabBtn} ${formMode === 'quick' ? styles.tabActive : ''}`}
          onClick={() => setFormMode('quick')}
        >
          <span className={styles.tabBtnInner}>
            <ZapIcon size={15} />
            <span>Quick Inquiry (30s)</span>
          </span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${formMode === 'detailed' ? styles.tabActive : ''}`}
          onClick={() => setFormMode('detailed')}
        >
          <span className={styles.tabBtnInner}>
            <FileTextIcon size={15} />
            <span>Detailed Scope</span>
          </span>
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        {/* Anti-spam Honeypot Field (Invisible to human users) */}
        <div className={styles.honeypot} aria-hidden="true">
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            tabIndex="-1"
            autoComplete="off"
          />
        </div>

        {error && (
          <div className={styles.errorAlert} role="alert">
            <p>{error}</p>
            <a 
              href="https://api.whatsapp.com/send?phone=919889338352&text=Hi%20Prince%2C%20I'm%20trying%20to%20send%20an%20enquiry%20via%20your%20website%20form" 
              target="_blank"
              rel="noopener noreferrer"
              className={styles.errorWhatsAppLink}
            >
              Message Prince directly on WhatsApp &rarr;
            </a>
          </div>
        )}

        <div className={styles.fieldsGrid}>
          {/* Full Name */}
          <div className={styles.fieldGroup}>
            <label htmlFor="name" className={styles.label}>
              Your Name <span className={styles.required}>*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Dr. Rajesh Sharma or Priya Patel"
              className={`${styles.input} ${fieldErrors.name ? styles.inputError : ''}`}
              required
            />
            {fieldErrors.name && <span className={styles.fieldErrorText}>{fieldErrors.name}</span>}
          </div>

          {/* WhatsApp / Phone */}
          <div className={styles.fieldGroup}>
            <label htmlFor="phone" className={styles.label}>
              WhatsApp / Mobile Number <span className={styles.required}>*</span>
            </label>
            <div className={styles.phoneInputWrapper}>
              <span className={styles.phonePrefix}>+91</span>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="98765 43210"
                className={`${styles.input} ${styles.inputWithPrefix} ${fieldErrors.phone ? styles.inputError : ''}`}
                required
              />
            </div>
            {fieldErrors.phone ? (
              <span className={styles.fieldErrorText}>{fieldErrors.phone}</span>
            ) : (
              <span className={styles.fieldHelpText}>Used strictly for project updates & quick quotes. No spam.</span>
            )}
          </div>
        </div>

        <div className={styles.fieldsGrid}>
          {/* Email Address */}
          <div className={styles.fieldGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address <span className={styles.required}>*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@yourbusiness.com"
              className={`${styles.input} ${fieldErrors.email ? styles.inputError : ''}`}
              required
            />
            {fieldErrors.email && <span className={styles.fieldErrorText}>{fieldErrors.email}</span>}
          </div>

          {/* Service Needed */}
          <div className={styles.fieldGroup}>
            <label htmlFor="service" className={styles.label}>
              Service You Need
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={styles.select}
            >
              {servicesList.map((svc) => (
                <option key={svc} value={svc}>{svc}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Detailed Mode Fields */}
        {formMode === 'detailed' && (
          <div className={styles.detailedSection}>
            <div className={styles.fieldsGrid}>
              <div className={styles.fieldGroup}>
                <label htmlFor="businessType" className={styles.label}>
                  Industry / Business Type
                </label>
                <input
                  id="businessType"
                  type="text"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  placeholder="e.g. Dental Clinic, CA Firm, Tile Showroom"
                  className={styles.input}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="budget" className={styles.label}>
                  Approximate Budget (₹)
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={styles.select}
                >
                  {budgetOptions.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Project Details */}
        <div className={styles.fieldGroup}>
          <label htmlFor="details" className={styles.label}>
            Brief Project Details {formMode === 'quick' ? '(Optional)' : ''}
          </label>
          <textarea
            id="details"
            name="details"
            rows={formMode === 'quick' ? 3 : 5}
            value={formData.details}
            onChange={handleChange}
            placeholder={
              formMode === 'quick' 
                ? "Briefly describe your business or what you want the website to do..."
                : "Mention existing website link, key pages needed, timeline expectations, or design references..."
            }
            className={styles.textarea}
          />
        </div>

        {/* Submit & Trust Row */}
        <div className={styles.submitArea}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.submitBtn}
          >
            {isSubmitting ? (
              <span className={styles.submittingState}>
                <span className={styles.spinner}></span> Sending inquiry...
              </span>
            ) : (
              'Send Project Inquiry →'
            )}
          </button>

          <div className={styles.privacyNote}>
            <LockIcon size={14} className={styles.lockIcon} />
            <span>
              Privacy guaranteed. No promotional spam. By submitting, you agree to our{' '}
              <Link href="/privacy" className={styles.privacyLink}>Privacy Policy</Link>.
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}

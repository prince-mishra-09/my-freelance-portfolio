"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';

const DESKTOP_SLIDES = [
  {
    id: 'gourmet-noir',
    title: 'Gourmet Noir',
    category: 'Fine Dining',
    slug: '/work/gourmet-noir',
    src: '/images/projects/gourmet-noir/gourmet-noir-desktop.jpg',
    alt: 'Gourmet Noir restaurant website preview',
    dark: true,
  },
  {
    id: 'atelier-kora',
    title: 'Atelier Kora',
    category: '3D Fashion Store',
    slug: '/work/atelier-kora',
    src: '/images/projects/atelier-kora/atelier-kora-wardrobe.jpg',
    alt: 'Atelier Kora 3D wardrobe storefront preview',
    dark: false,
  },
  {
    id: 'agrawal-dental',
    title: 'Agrawal Dental Care',
    category: 'Dental Clinic',
    slug: '/work/agrawal-dental',
    src: '/images/projects/agrawal-dental/agrawal-dental-desktop.jpg',
    alt: 'Agrawal Dental Care website preview',
    dark: false,
  },
  {
    id: 'taxpex',
    title: 'Taxpex',
    category: 'Accounting Firm',
    slug: '/work/taxpex',
    src: '/images/projects/taxpex/taxpex-desktop.webp',
    alt: 'Taxpex accounting firm website preview',
    dark: false,
  },
  {
    id: 'interior-design',
    title: 'Interior Design',
    category: 'Architecture Studio',
    slug: '/work/interior-design',
    src: '/images/projects/interior/interior-design-desktop.webp',
    alt: 'Interior Design studio website preview',
    dark: false,
  },
  {
    id: 'jk-hospital',
    title: 'JK Hospital',
    category: 'Orthopedic Care',
    slug: '/work/jk-hospital',
    src: '/images/projects/jk-hospital/jk-hospital-desktop.webp',
    alt: 'JK Hospital website preview',
    dark: false,
  },
];

const MOBILE_SLIDES = [
  {
    id: 'tiles-shop-mobile',
    title: 'Tiles Shop',
    slug: '/work/tiles-shop',
    src: '/images/projects/tiles-shop/tiles-shop-mobile.jpg',
    alt: 'Kajaria Display Centre tiles showroom mobile preview',
  },
  {
    id: 'interior-mobile',
    title: 'Interior Design',
    slug: '/work/interior-design',
    src: '/images/projects/interior/interior-design-mobile.webp',
    alt: 'Interior Design mobile website preview',
  },
  {
    id: 'jk-hospital-mobile',
    title: 'JK Hospital',
    slug: '/work/jk-hospital',
    src: '/images/projects/jk-hospital/jk-hospital-mobile.webp',
    alt: 'JK Hospital mobile website preview',
  },
];

export default function HeroShowcase() {
  const [desktopIdx, setDesktopIdx] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const desktopTimer = setInterval(() => {
      setDesktopIdx((prev) => (prev + 1) % DESKTOP_SLIDES.length);
    }, 3800);

    const mobileTimer = setInterval(() => {
      setMobileIdx((prev) => (prev + 1) % MOBILE_SLIDES.length);
    }, 4500);

    return () => {
      clearInterval(desktopTimer);
      clearInterval(mobileTimer);
    };
  }, [isPaused]);

  const activeDesktop = DESKTOP_SLIDES[desktopIdx];
  const activeMobile = MOBILE_SLIDES[mobileIdx];

  return (
    <div
      className={styles.visuals}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.visualWrapper}>
        {/* Desktop Mockup — auto-rotating slideshow */}
        <Link
          href={activeDesktop.slug}
          className={`${styles.desktopFrame} ${activeDesktop.dark ? styles.desktopFrameDark : ''}`}
          aria-label={`View case study for ${activeDesktop.title}`}
        >
          <div className={`${styles.browserHeader} ${activeDesktop.dark ? styles.browserHeaderDark : ''}`}>
            <span className={styles.dotRed}></span>
            <span className={styles.dotYellow}></span>
            <span className={styles.dotGreen}></span>
            <span className={`${styles.browserTitle} ${activeDesktop.dark ? styles.browserTitleDark : ''}`}>
              {activeDesktop.title} · {activeDesktop.category}
            </span>
            <span className={styles.liveDotBadge}>Live</span>
          </div>

          <div className={styles.desktopScreen}>
            {DESKTOP_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`${styles.heroSlide} ${idx === desktopIdx ? styles.heroSlideActive : ''}`}
                aria-hidden={idx !== desktopIdx}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="(max-width: 1024px) 100vw, 640px"
                />
              </div>
            ))}
          </div>
        </Link>

        {/* Mobile Mockup (overlapping) — auto-rotating slideshow */}
        <Link
          href={activeMobile.slug}
          className={styles.mobileFrame}
          aria-label={`View mobile preview for ${activeMobile.title}`}
        >
          <div className={styles.mobileNotch} aria-hidden="true"></div>
          <div className={styles.mobileScreen}>
            {MOBILE_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`${styles.heroSlide} ${idx === mobileIdx ? styles.heroSlideActive : ''}`}
                aria-hidden={idx !== mobileIdx}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="220px"
                />
              </div>
            ))}
          </div>
        </Link>
      </div>

      {/* Interactive slide bar underneath */}
      <div className={styles.showcaseBar}>
        <div className={styles.slideDots} role="tablist" aria-label="Featured website previews">
          {DESKTOP_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === desktopIdx}
              aria-label={`Show ${slide.title}`}
              className={`${styles.slideDot} ${idx === desktopIdx ? styles.slideDotActive : ''}`}
              onClick={() => setDesktopIdx(idx)}
            />
          ))}
        </div>

        <Link href={activeDesktop.slug} className={styles.activeProjectLink}>
          <span>{activeDesktop.title}</span>
          <span className={styles.linkArrow}>&rarr;</span>
        </Link>
      </div>
    </div>
  );
}

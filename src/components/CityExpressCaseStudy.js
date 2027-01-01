"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CopyIcon,
  ExpandIcon,
  LayersIcon,
  MonitorIcon,
  SmartphoneIcon,
  WhatsAppIcon,
} from './Icons';
import styles from './CityExpressCaseStudy.module.css';

export default function CityExpressCaseStudy({ project, nextProject }) {
  const modules = project.appModules || [];
  const orderFlow = project.orderFlow || [];

  const allFlatScreens = modules.flatMap((mod) =>
    mod.screens.map((s) => ({
      ...s,
      moduleId: mod.id,
      moduleTitle: mod.title,
      mode: mod.mode,
    }))
  );

  const [activeModuleId, setActiveModuleId] = useState(modules[0]?.id || 'customer');
  const [activeAdminIdx, setActiveAdminIdx] = useState(0);
  const [activeFlowIdx, setActiveFlowIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [copiedHex, setCopiedHex] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const activeModule = modules.find((m) => m.id === activeModuleId) || modules[0];
  const adminModule = modules.find((m) => m.id === 'admin');
  const activeAdminScreen = adminModule?.screens?.[activeAdminIdx] || adminModule?.screens?.[0];
  const activeFlow = orderFlow[activeFlowIdx] || orderFlow[0];

  const openLightboxBySrc = (src) => {
    const idx = allFlatScreens.findIndex((s) => s.src === src);
    if (idx >= 0) setLightboxIdx(idx);
  };

  const goPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + allFlatScreens.length) % allFlatScreens.length
    );
  }, [allFlatScreens.length]);

  const goNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % allFlatScreens.length
    );
  }, [allFlatScreens.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, goPrev, goNext]);

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // ignore clipboard errors gracefully
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1600);
  };

  const handleCopyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // ignore clipboard errors gracefully
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const lightboxScreen = lightboxIdx !== null ? allFlatScreens[lightboxIdx] : null;

  return (
    <div className={styles.wrapper}>
      {/* Breadcrumb & Share */}
      <div className={`container ${styles.breadcrumbRow}`}>
        <Link href="/work" className={styles.backLink}>
          &larr; Back to all work
        </Link>
        <div className={styles.breadcrumbRight}>
          <span className={styles.ecosystemPill}>
            <LayersIcon size={13} />
            <span>{allFlatScreens.length} Curated Screens · 3 Interactive Modules</span>
          </span>
          <button
            type="button"
            onClick={handleCopyPageLink}
            className={styles.shareBtn}
            aria-label={`Copy link to ${project.title} case study`}
          >
            {copiedLink ? <CheckIcon size={14} className={styles.checkGreen} /> : <CopyIcon size={14} />}
            <span>{copiedLink ? 'Link Copied' : 'Share Case Study'}</span>
          </button>
        </div>
      </div>

      {/* 1. Hero Section + Ecosystem Composite */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroTopGrid}>
            <div className={styles.heroText}>
              <div className={styles.badgeLine}>
                <span className={styles.categoryBadge}>{project.category}</span>
                <span className={styles.demoTag}>Demo Data Preview</span>
              </div>
              <h1 className={styles.projectTitle}>{project.title}</h1>
              <p className={styles.projectSubtitle}>{project.subtitle}</p>
              <p className={styles.positioning}>{project.positioning}</p>

              <div className={styles.heroActions}>
                <a
                  href={`https://api.whatsapp.com/send?phone=919889338352&text=${encodeURIComponent(
                    `Hi Prince, I explored the ${project.title} app ecosystem on xwaked.com and want to discuss a custom app / delivery platform.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsAppPrimary}
                >
                  <WhatsAppIcon size={18} />
                  <span>Request App Walkthrough</span>
                </a>
                <a href="#screen-explorer" className={styles.secondaryHeroBtn}>
                  <span>Explore All {allFlatScreens.length} Screens</span>
                  <span>&darr;</span>
                </a>
              </div>
            </div>

            <div className={styles.metadataCard}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Industry</span>
                <span className={styles.metaValue}>{project.metadata.industry}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Scope</span>
                <span className={styles.metaValue}>{project.metadata.scope}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Modules</span>
                <span className={styles.metaValue}>Customer · Restaurant KDS · Rider · Admin</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Access</span>
                <span className={styles.metaValue}>Live demo shared on WhatsApp</span>
              </div>
            </div>
          </div>

          {/* Composite Ecosystem Showcase (Admin Desktop + Customer & KDS Phones) */}
          <div className={styles.compositeStage}>
            <button
              type="button"
              className={styles.compositeDesktop}
              onClick={() => openLightboxBySrc('/images/projects/city-express/admin/fleet-map.png')}
              aria-label="Inspect City Express Live Fleet Map"
            >
              <div className={styles.browserBar}>
                <div className={styles.browserDots} aria-hidden="true">
                  <span className={styles.dotRed}></span>
                  <span className={styles.dotYellow}></span>
                  <span className={styles.dotGreen}></span>
                </div>
                <span className={styles.browserTitle}>City Express · Admin Operations &amp; Fleet Map</span>
                <span className={styles.zoomBadge}>
                  <ExpandIcon size={12} />
                </span>
              </div>
              <div className={styles.compositeDesktopScreen}>
                <Image
                  src="/images/projects/city-express/admin/fleet-map.png"
                  alt="City Express Admin Live Fleet GPS Map"
                  fill
                  priority
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="(max-width: 1024px) 100vw, 1080px"
                />
              </div>
            </button>

            <button
              type="button"
              className={styles.compositePhoneLeft}
              onClick={() => openLightboxBySrc('/images/projects/city-express/customer/tracking.png')}
              aria-label="Inspect Customer Live Order Tracking screen"
            >
              <div className={styles.phoneSpeaker} aria-hidden="true"></div>
              <div className={styles.compositePhoneScreen}>
                <Image
                  src="/images/projects/city-express/customer/tracking.png"
                  alt="City Express Customer Live GPS Tracking"
                  fill
                  priority
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="220px"
                />
              </div>
            </button>

            <button
              type="button"
              className={styles.compositePhoneRight}
              onClick={() => openLightboxBySrc('/images/projects/city-express/restaurant/kds-pending.png')}
              aria-label="Inspect Restaurant Kitchen KDS screen"
            >
              <div className={styles.phoneSpeaker} aria-hidden="true"></div>
              <div className={styles.compositePhoneScreen}>
                <Image
                  src="/images/projects/city-express/restaurant/kds-pending.png"
                  alt="City Express Restaurant Partner KDS App"
                  fill
                  priority
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="220px"
                />
              </div>
            </button>
          </div>

          {/* 4-Part Ecosystem Strip */}
          <div className={styles.ecosystemGrid}>
            <div className={styles.ecoCard}>
              <span className={styles.ecoNum}>01</span>
              <h3>Customer App</h3>
              <p>Food &amp; Grocery browsing, dish add-ons, GPS checkout, and live tracking.</p>
            </div>
            <div className={styles.ecoCard}>
              <span className={styles.ecoNum}>02</span>
              <h3>Restaurant Partner &amp; KDS</h3>
              <p>Live incoming order chimes, Accept/Reject flow, menu stock &amp; outlet controls.</p>
            </div>
            <div className={styles.ecoCard}>
              <span className={styles.ecoNum}>03</span>
              <h3>Admin Operations Hub</h3>
              <p>Revenue velocity, live rider GPS map, web KDS backup, orders &amp; payouts.</p>
            </div>
            <div className={styles.ecoCard}>
              <span className={styles.ecoNum}>04</span>
              <h3>Rider Fleet Network</h3>
              <p>Live GPS location telemetry, hub assignment &amp; 4-digit PIN doorstep handoff.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive "How One Order Flows" Journey */}
      {orderFlow.length > 0 && activeFlow && (
        <section className={styles.flowSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Interactive Workflow</span>
              <h2 className={styles.sectionTitle}>How one order moves end-to-end</h2>
              <p className={styles.sectionSub}>
                Click any step below to see how Customer, Kitchen, and Admin stay synchronized from order placement to doorstep delivery.
              </p>
            </div>

            <div className={styles.flowGrid}>
              <div className={styles.flowSteps}>
                {orderFlow.map((step, idx) => {
                  const isActive = idx === activeFlowIdx;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => setActiveFlowIdx(idx)}
                      className={`${styles.flowStepCard} ${isActive ? styles.flowStepActive : ''}`}
                      aria-pressed={isActive}
                    >
                      <div className={styles.flowStepTop}>
                        <span className={styles.flowStepNum}>{step.num}</span>
                        <span className={styles.flowActor}>{step.actor}</span>
                      </div>
                      <h3 className={styles.flowStepTitle}>{step.title}</h3>
                      <p className={styles.flowStepDesc}>{step.summary}</p>
                    </button>
                  );
                })}
              </div>

              <div className={styles.flowPreviewBox}>
                <button
                  type="button"
                  onClick={() => openLightboxBySrc(activeFlow.screen)}
                  className={activeFlow.mode === 'desktop' ? styles.flowDesktopFrame : styles.flowPhoneFrame}
                  aria-label={`Zoom into ${activeFlow.title} screen`}
                >
                  {activeFlow.mode === 'desktop' ? (
                    <>
                      <div className={styles.browserBar}>
                        <div className={styles.browserDots} aria-hidden="true">
                          <span className={styles.dotRed}></span>
                          <span className={styles.dotYellow}></span>
                          <span className={styles.dotGreen}></span>
                        </div>
                        <span className={styles.browserTitle}>{activeFlow.actor}</span>
                        <span className={styles.zoomBadge}><ExpandIcon size={12} /></span>
                      </div>
                      <div className={styles.flowDesktopScreen}>
                        <Image
                          src={activeFlow.screen}
                          alt={`${activeFlow.title} — ${activeFlow.actor}`}
                          fill
                          style={{ objectFit: 'cover', objectPosition: 'center top' }}
                          sizes="(max-width: 1024px) 100vw, 620px"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.phoneSpeaker} aria-hidden="true"></div>
                      <div className={styles.flowPhoneScreen}>
                        <Image
                          src={activeFlow.screen}
                          alt={`${activeFlow.title} — ${activeFlow.actor}`}
                          fill
                          style={{ objectFit: 'cover', objectPosition: 'center top' }}
                          sizes="280px"
                        />
                      </div>
                    </>
                  )}
                </button>
                <p className={styles.flowCaption}>
                  <strong>Step {activeFlow.num} ({activeFlow.title}):</strong> {activeFlow.caption}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Tabbed Screen Explorer (All 18 Clean Screens Grouped by Role) */}
      <section id="screen-explorer" className={styles.explorerSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Screen-by-Screen Gallery</span>
            <h2 className={styles.sectionTitle}>Explore every app &amp; dashboard</h2>
            <p className={styles.sectionSub}>
              Switch roles below to inspect the real UI inside crisp device frames. Click any screen to zoom fullscreen with arrow-key navigation.
            </p>
          </div>

          {/* Role Module Tabs */}
          <div className={styles.moduleTabsWrapper}>
            <div className={styles.moduleTabs} role="tablist" aria-label="City Express app modules">
              {modules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={activeModuleId === mod.id}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`${styles.moduleTab} ${activeModuleId === mod.id ? styles.moduleTabActive : ''}`}
                >
                  {mod.mode === 'desktop' ? <MonitorIcon size={15} /> : <SmartphoneIcon size={15} />}
                  <span>{mod.title}</span>
                  <span className={styles.tabCount}>{mod.screens.length}</span>
                </button>
              ))}
            </div>
          </div>

          {activeModule && (
            <div className={styles.moduleBody}>
              <div className={styles.moduleSummaryRow}>
                <div>
                  <span className={styles.moduleBadge}>{activeModule.badge}</span>
                  <h3 className={styles.moduleHeading}>{activeModule.title}</h3>
                  <p className={styles.moduleDesc}>{activeModule.summary}</p>
                </div>
              </div>

              {/* Mobile Phone Grid (Customer App / Restaurant Partner App) */}
              {activeModule.mode === 'mobile' && (
                <div className={styles.phoneGrid}>
                  {activeModule.screens.map((screen) => (
                    <article key={screen.src} className={styles.phoneCard}>
                      <button
                        type="button"
                        onClick={() => openLightboxBySrc(screen.src)}
                        className={styles.phoneMockupBtn}
                        aria-label={`Open ${screen.label} fullscreen`}
                      >
                        <div className={styles.phoneSpeaker} aria-hidden="true"></div>
                        <div className={styles.phoneViewport}>
                          <Image
                            src={screen.src}
                            alt={`${activeModule.title} — ${screen.label}`}
                            fill
                            style={{ objectFit: 'cover', objectPosition: 'center top' }}
                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 280px"
                          />
                        </div>
                        <span className={styles.hoverExpandBadge}>
                          <ExpandIcon size={13} />
                          <span>Zoom</span>
                        </span>
                      </button>

                      <div className={styles.phoneMeta}>
                        <div className={styles.phoneMetaTop}>
                          <span className={styles.stepPill}>{screen.step}</span>
                          <h4>{screen.label}</h4>
                        </div>
                        <p>{screen.caption}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Desktop Browser Switcher + Grid (Admin Operations Hub) */}
              {activeModule.mode === 'desktop' && activeAdminScreen && (
                <div className={styles.adminShowcase}>
                  <div className={styles.adminMainFrame}>
                    <div className={styles.browserBar}>
                      <div className={styles.browserDots} aria-hidden="true">
                        <span className={styles.dotRed}></span>
                        <span className={styles.dotYellow}></span>
                        <span className={styles.dotGreen}></span>
                      </div>
                      <span className={styles.browserTitle}>
                        Admin Operations Hub · {activeAdminScreen.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => openLightboxBySrc(activeAdminScreen.src)}
                        className={styles.inlineExpandBtn}
                      >
                        <ExpandIcon size={13} />
                        <span>Fullscreen</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => openLightboxBySrc(activeAdminScreen.src)}
                      className={styles.adminDesktopViewport}
                      aria-label={`Inspect ${activeAdminScreen.label} fullscreen`}
                    >
                      <Image
                        src={activeAdminScreen.src}
                        alt={`City Express Admin — ${activeAdminScreen.label}`}
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                        sizes="(max-width: 1024px) 100vw, 1180px"
                      />
                    </button>
                    <p className={styles.adminCaption}>
                      <strong>{activeAdminScreen.step} · {activeAdminScreen.label}:</strong> {activeAdminScreen.caption}
                    </p>
                  </div>

                  <div className={styles.adminThumbsGrid}>
                    {activeModule.screens.map((screen, idx) => (
                      <button
                        key={screen.src}
                        type="button"
                        onClick={() => setActiveAdminIdx(idx)}
                        className={`${styles.adminThumbCard} ${idx === activeAdminIdx ? styles.adminThumbActive : ''}`}
                      >
                        <div className={styles.adminThumbImg}>
                          <Image
                            src={screen.src}
                            alt={`Thumbnail ${screen.label}`}
                            fill
                            style={{ objectFit: 'cover', objectPosition: 'center top' }}
                            sizes="280px"
                          />
                        </div>
                        <div className={styles.adminThumbText}>
                          <span className={styles.stepPill}>{screen.step}</span>
                          <span>{screen.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Rider App Transparency Note */}
          <div className={styles.riderNoteBox}>
            <span className={styles.riderNoteLabel}>Rider App Screens</span>
            <p>
              The companion Delivery Partner App handles rider OTP login, pickup confirmation, live GPS location broadcasting (seen inside the <strong>Admin Fleet Map</strong> and <strong>Customer Tracking</strong> views above), and 4-digit PIN doorstep verification. Updated rider UI screenshots will be added shortly.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Context, Strategy & Visual Palette */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={styles.editorialGrid}>
            <div className={styles.editorialCard}>
              <h3>Business Context</h3>
              <p>{project.businessContext}</p>
            </div>
            <div className={styles.editorialCard}>
              <h3>Core Challenge</h3>
              <p>{project.challenge}</p>
            </div>
            <div className={styles.editorialCard}>
              <h3>Product Strategy</h3>
              <p>{project.strategy}</p>
            </div>
          </div>

          <div className={styles.twoColBottom}>
            <div className={styles.editorialCard}>
              <h3>Key Capabilities Built</h3>
              <ul className={styles.highlightsList}>
                {project.interactiveHighlights.map((item) => (
                  <li key={item} className={styles.highlightItem}>
                    <CheckIcon size={15} className={styles.checkGreen} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.editorialCard}>
              <div className={styles.paletteTop}>
                <h3>City Express Palette</h3>
                <span className={styles.paletteHint}>Click to copy hex</span>
              </div>
              <div className={styles.paletteGrid}>
                {project.palette.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className={styles.swatchCard}
                  >
                    <div className={styles.swatchColor} style={{ backgroundColor: swatch.hex }} />
                    <span className={styles.swatchName}>{swatch.name}</span>
                    <span className={styles.swatchHex}>
                      {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.outcomeBar}>
            <div>
              <h3>Capabilities &amp; Status</h3>
              <p>{project.outcome}</p>
            </div>
            <ul className={styles.techList}>
              {project.technology.map((t) => (
                <li key={t} className={styles.techTag}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className={styles.nextProjectSection}>
        <div className={`container ${styles.nextProjectContainer}`}>
          <span className={styles.nextLabel}>Next Case Study</span>
          <Link href={nextProject.slug} className={styles.nextLink}>
            <span className={styles.nextTitle}>{nextProject.title}</span>
            <span className={styles.nextArrow}>&rarr;</span>
          </Link>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxScreen && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} fullscreen screen viewer`}
          onClick={() => setLightboxIdx(null)}
        >
          <div className={styles.lightboxDialog} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxHeader}>
              <div className={styles.lightboxHeaderLeft}>
                <span className={styles.lightboxModule}>{lightboxScreen.moduleTitle}</span>
                <span className={styles.lightboxTitle}>
                  {lightboxScreen.step} · {lightboxScreen.label}
                </span>
                <span className={styles.lightboxCount}>
                  {lightboxIdx + 1} / {allFlatScreens.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className={styles.lightboxClose}
                aria-label="Close fullscreen viewer"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className={styles.lightboxStage}>
              <Image
                src={lightboxScreen.src}
                alt={`${lightboxScreen.moduleTitle} — ${lightboxScreen.label}`}
                fill
                style={{ objectFit: 'contain' }}
                sizes="100vw"
              />
              <button
                type="button"
                onClick={goPrev}
                className={`${styles.lightboxArrow} ${styles.lightboxPrev}`}
                aria-label="Previous screen"
              >
                <ChevronLeftIcon size={24} />
              </button>
              <button
                type="button"
                onClick={goNext}
                className={`${styles.lightboxArrow} ${styles.lightboxNext}`}
                aria-label="Next screen"
              >
                <ChevronRightIcon size={24} />
              </button>
            </div>

            <p className={styles.lightboxCaption}>{lightboxScreen.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}

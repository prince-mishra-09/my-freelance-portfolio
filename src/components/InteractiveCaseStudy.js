"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  CubeIcon,
  ExpandIcon,
  MonitorIcon,
  SmartphoneIcon,
  WhatsAppIcon,
} from './Icons';
import styles from './InteractiveCaseStudy.module.css';

const TABS = [
  { id: 'overview', num: '01', label: 'Overview' },
  { id: 'strategy', num: '02', label: 'Strategy & UX' },
  { id: 'visual', num: '03', label: 'Visual System' },
  { id: 'outcome', num: '04', label: 'Build & Outcome' },
  { id: 'all', num: '•', label: 'Read All' },
];

const KORA_SWATCHES = [
  { name: 'Beige', hex: '#DDD3C3', glow: 'rgba(221, 211, 195, 0.32)' },
  { name: 'Ivory', hex: '#F3EFE6', glow: 'rgba(243, 239, 230, 0.45)' },
  { name: 'Sage', hex: '#767D71', glow: 'rgba(118, 125, 113, 0.22)' },
];

const KORA_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export default function InteractiveCaseStudy({ project, nextProject }) {
  const isOngoing = project.status === 'ongoing';

  const screens = project.screens?.length
    ? project.screens
    : (project.keyScreens?.length
        ? project.keyScreens.map((src, idx) => ({
            src,
            label: `Screen 0${idx + 1}`,
            mode: src.includes('mobile') ? 'mobile' : 'desktop',
            caption: `${project.title} preview ${idx + 1}`,
          }))
        : (project.coverImage
            ? [{ src: project.coverImage, label: 'Desktop View', mode: 'desktop', caption: project.description }]
            : []));

  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [viewportOverride, setViewportOverride] = useState('auto'); // 'auto' | 'desktop' | 'mobile'
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedPhase, setExpandedPhase] = useState(
    project.buildProgress?.find(p => p.status === 'in_progress')?.phase || project.buildProgress?.[0]?.phase || null
  );
  const [copiedHex, setCopiedHex] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Interactive preview controls for Atelier Kora
  const [koraColor, setKoraColor] = useState(KORA_SWATCHES[0]);
  const [koraSize, setKoraSize] = useState('S');

  const activeScreen = screens[activeScreenIdx] || screens[0];
  const hasMobileScreen = screens.some(s => s.mode === 'mobile');
  const displayMode = viewportOverride === 'auto'
    ? (activeScreen?.mode || 'desktop')
    : viewportOverride;

  const goPrev = useCallback(() => {
    setActiveScreenIdx(prev => (prev - 1 + screens.length) % screens.length);
  }, [screens.length]);

  const goNext = useCallback(() => {
    setActiveScreenIdx(prev => (prev + 1) % screens.length);
  }, [screens.length]);

  // Keyboard controls for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 3.5,
      y: (px - 0.5) * 3.5,
    });
  };

  const handleStageLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(''), 1600);
    } catch {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(''), 1600);
    }
  };

  const handleCopyPageLink = async () => {
    try {
      const shareUrl = window.location.href;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  const showSection = (id) => activeTab === 'all' || activeTab === id;

  return (
    <div className={styles.wrapper}>
      {/* Back Breadcrumb */}
      <div className={`container ${styles.breadcrumbRow}`}>
        <Link href="/work" className={styles.backLink}>
          &larr; Back to all work
        </Link>
        <div className={styles.breadcrumbRight}>
          {isOngoing && (
            <span className={styles.ongoingTopPill}>
              <span className={styles.liveDot} aria-hidden="true"></span>
              <span>Ongoing Build · {project.overallProgress ?? 74}% Complete</span>
            </span>
          )}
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

      {/* 1. Hero Header */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroTopGrid}>
            <div className={styles.heroHeader}>
              <div className={styles.badgeLine}>
                <span className={styles.categoryBadge}>{project.category}</span>
                {isOngoing && (
                  <span className={styles.statusTag}>
                    <CubeIcon size={13} />
                    <span>In Active Development</span>
                  </span>
                )}
              </div>

              <h1 className={styles.projectTitle}>{project.title}</h1>
              {project.subtitle && <p className={styles.projectSubtitle}>{project.subtitle}</p>}
              <p className={styles.positioning}>{project.positioning || project.description}</p>

              <div className={styles.heroActions}>
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.liveBtn}>
                    <span>Visit Live Website</span>
                    <span className={styles.arrowUp}>&#8599;</span>
                  </a>
                ) : (
                  <span className={styles.comingSoonHeroBtn}>
                    <ClockIcon size={15} />
                    <span>{isOngoing ? 'Live Link · Coming Soon' : (project.liveStatus || 'Preview on Request')}</span>
                  </span>
                )}

                <a
                  href={`https://api.whatsapp.com/send?phone=919889338352&text=${encodeURIComponent(
                    isOngoing
                      ? `Hi Prince, I saw the ongoing ${project.title} project on xwaked.com and would love an early walkthrough!`
                      : project.url
                        ? `Hi Prince, I liked the ${project.title} case study on xwaked.com and want to discuss a similar website.`
                        : `Hi Prince, I liked the ${project.title} showcase on xwaked.com — could you share the live demo link?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsAppBtn}
                >
                  <WhatsAppIcon size={17} />
                  <span>
                    {isOngoing
                      ? 'Request Early Preview'
                      : project.url
                        ? 'Build Something Similar'
                        : 'Request Live Demo'}
                  </span>
                </a>
              </div>
            </div>

            {project.metadata && (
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
                  <span className={styles.metaLabel}>Website</span>
                  <span className={styles.metaValue}>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                        {project.metadata.website} &#8599;
                      </a>
                    ) : (
                      <span className={styles.metaComingSoon}>
                        {isOngoing ? 'Coming Soon' : (project.liveStatus || 'On Request')}
                      </span>
                    )}
                  </span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Status / Year</span>
                  <span className={styles.metaValue}>{project.metadata.year}</span>
                </div>
              </div>
            )}
          </div>

          {/* 2. Interactive Showcase Stage */}
          {screens.length > 0 && (
            <div className={styles.showcaseCard}>
              <div className={styles.showcaseToolbar}>
                {/* Screen Tabs */}
                <div className={styles.screenTabs} role="tablist" aria-label="Case study screens">
                  {screens.map((screen, idx) => (
                    <button
                      key={screen.src}
                      type="button"
                      role="tab"
                      aria-selected={activeScreenIdx === idx}
                      className={`${styles.screenTab} ${activeScreenIdx === idx ? styles.screenTabActive : ''}`}
                      onClick={() => {
                        setActiveScreenIdx(idx);
                        setViewportOverride('auto');
                      }}
                    >
                      <span>{screen.label}</span>
                    </button>
                  ))}
                </div>

                {/* Right Controls: Viewport + Fullscreen */}
                <div className={styles.toolbarRight}>
                  {hasMobileScreen && (
                    <div className={styles.deviceToggle} aria-label="Switch device preview frame">
                      <button
                        type="button"
                        className={`${styles.deviceBtn} ${displayMode === 'desktop' ? styles.deviceBtnActive : ''}`}
                        onClick={() => setViewportOverride('desktop')}
                        title="Desktop frame"
                        aria-label="Desktop frame"
                      >
                        <MonitorIcon size={16} />
                      </button>
                      <button
                        type="button"
                        className={`${styles.deviceBtn} ${displayMode === 'mobile' ? styles.deviceBtnActive : ''}`}
                        onClick={() => setViewportOverride('mobile')}
                        title="Mobile frame"
                        aria-label="Mobile frame"
                      >
                        <SmartphoneIcon size={16} />
                      </button>
                    </div>
                  )}

                  {screens.length > 1 && (
                    <div className={styles.navArrows}>
                      <button type="button" onClick={goPrev} className={styles.iconBtn} aria-label="Previous screen">
                        <ChevronLeftIcon size={18} />
                      </button>
                      <span className={styles.counter}>
                        {activeScreenIdx + 1} / {screens.length}
                      </span>
                      <button type="button" onClick={goNext} className={styles.iconBtn} aria-label="Next screen">
                        <ChevronRightIcon size={18} />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className={styles.expandBtn}
                    aria-label="Open fullscreen viewer"
                  >
                    <ExpandIcon size={15} />
                    <span>Expand</span>
                  </button>
                </div>
              </div>

              {/* Interactive Tilt Stage */}
              <div
                className={`${styles.stageArea} ${displayMode === 'mobile' ? styles.stageAreaMobile : ''}`}
                onMouseMove={handleStageMove}
                onMouseLeave={handleStageLeave}
                style={project.id === 'atelier-kora' ? { backgroundColor: koraColor.glow } : undefined}
              >
                <div
                  className={displayMode === 'mobile' ? styles.phoneFrame : styles.browserFrame}
                  style={{
                    transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  }}
                >
                  {displayMode === 'desktop' ? (
                    <div className={styles.browserBar}>
                      <div className={styles.browserDots}>
                        <span className={styles.dotRed}></span>
                        <span className={styles.dotYellow}></span>
                        <span className={styles.dotGreen}></span>
                      </div>
                      <span className={styles.browserUrl}>
                        {project.url ? project.metadata?.website || project.url : `${project.id}.preview · Coming Soon`}
                      </span>
                      <span className={styles.browserHint}>Click image to zoom</span>
                    </div>
                  ) : (
                    <div className={styles.phoneNotch} aria-hidden="true"></div>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className={displayMode === 'mobile' ? styles.phoneScreenBtn : styles.desktopScreenBtn}
                    aria-label={`Zoom into ${activeScreen?.label}`}
                  >
                    <Image
                      src={activeScreen.src}
                      alt={`${project.title} — ${activeScreen.label}`}
                      fill
                      priority
                      style={{
                        objectFit: displayMode === 'mobile' ? 'contain' : 'cover',
                        objectPosition: 'center top',
                      }}
                      sizes="(max-width: 1024px) 100vw, 1200px"
                    />
                  </button>
                </div>
              </div>

              {/* Caption + Atelier Kora Interactive Swatch Playground */}
              <div className={styles.stageFooter}>
                <p className={styles.stageCaption}>
                  <strong>{activeScreen?.label}:</strong> {activeScreen?.caption}
                </p>

                {project.id === 'atelier-kora' && (
                  <div className={styles.playgroundBar}>
                    <span className={styles.playgroundLabel}>Try concept swatches:</span>
                    <div className={styles.swatchGroup}>
                      {KORA_SWATCHES.map(swatch => (
                        <button
                          key={swatch.name}
                          type="button"
                          onClick={() => {
                            setKoraColor(swatch);
                            if (screens.length > 1) setActiveScreenIdx(1);
                          }}
                          className={`${styles.koraSwatch} ${koraColor.name === swatch.name ? styles.koraSwatchActive : ''}`}
                          aria-pressed={koraColor.name === swatch.name}
                        >
                          <span className={styles.swatchDot} style={{ backgroundColor: swatch.hex }}></span>
                          <span>{swatch.name}</span>
                        </button>
                      ))}
                    </div>
                    <div className={styles.sizeGroup} aria-label="Preview garment sizes">
                      {KORA_SIZES.map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setKoraSize(size)}
                          className={`${styles.sizeBtn} ${koraSize === size ? styles.sizeBtnActive : ''}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    <span className={styles.selectionSummary}>
                      Selected: <strong>{koraColor.name}</strong> · Size <strong>{koraSize}</strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnail Strip */}
              {screens.length > 1 && (
                <div className={styles.thumbStrip}>
                  {screens.map((screen, idx) => (
                    <button
                      key={screen.src}
                      type="button"
                      onClick={() => {
                        setActiveScreenIdx(idx);
                        setViewportOverride('auto');
                      }}
                      className={`${styles.thumbCard} ${activeScreenIdx === idx ? styles.thumbActive : ''}`}
                    >
                      <div className={styles.thumbImage}>
                        <Image
                          src={screen.src}
                          alt={`Thumbnail ${screen.label}`}
                          fill
                          style={{ objectFit: 'cover', objectPosition: 'center top' }}
                          sizes="220px"
                        />
                      </div>
                      <span className={styles.thumbLabel}>{screen.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Interactive Build Roadmap (ongoing tracker or shipped breakdown) */}
      {project.buildProgress?.length > 0 && (
        <section className={styles.progressSection}>
          <div className={`container ${styles.progressContainer}`}>
            <div className={styles.progressHeader}>
              <div>
                <span className={styles.sectionEyebrow}>
                  {isOngoing ? 'Live Build Tracker' : 'Shipped Build Breakdown'}
                </span>
                <h2 className={styles.blockHeading}>
                  {isOngoing ? "What's being built right now" : 'How this project came together'}
                </h2>
                <p className={styles.blockSub}>
                  {isOngoing
                    ? 'Click any phase below to see the exact status of this ongoing website build.'
                    : 'Click any phase below to explore the milestones shipped for the live launch.'}
                </p>
              </div>
              <div className={styles.overallCircle}>
                <span className={styles.overallNumber}>{project.overallProgress ?? 100}%</span>
                <span className={styles.overallLabel}>{isOngoing ? 'Complete' : 'Shipped'}</span>
              </div>
            </div>

            <div className={styles.overallTrack}>
              <div
                className={styles.overallFill}
                style={{ width: `${project.overallProgress ?? 100}%` }}
              />
            </div>

            <div className={styles.phasesList}>
              {project.buildProgress.map(item => {
                const isOpen = expandedPhase === item.phase;
                const statusText = item.status === 'completed'
                  ? 'Completed'
                  : item.status === 'in_progress'
                    ? 'In Progress'
                    : 'Up Next';

                return (
                  <div
                    key={item.phase}
                    className={`${styles.phaseCard} ${isOpen ? styles.phaseCardOpen : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.phaseTrigger}
                      onClick={() => setExpandedPhase(isOpen ? null : item.phase)}
                      aria-expanded={isOpen}
                    >
                      <div className={styles.phaseLeft}>
                        <span className={styles.phaseNum}>{item.phase}</span>
                        <span className={styles.phaseTitle}>{item.title}</span>
                      </div>
                      <div className={styles.phaseRight}>
                        <span className={`${styles.phaseStatus} ${styles[`status_${item.status}`]}`}>
                          {item.status === 'completed' && <CheckIcon size={12} />}
                          <span>{statusText}</span>
                        </span>
                        <span className={styles.phasePercent}>{item.percent}%</span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className={styles.phaseBody}>
                        <div className={styles.phaseMiniTrack}>
                          <div
                            className={`${styles.phaseMiniFill} ${styles[`fill_${item.status}`]}`}
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                        <p className={styles.phaseDetail}>{item.detail}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. Interactive Case Study Explorer Tabs */}
      <section className={styles.explorerSection}>
        <div className="container">
          <div className={styles.tabNavWrapper}>
            <div className={styles.tabNav} role="tablist" aria-label="Case study sections">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`${styles.explorerTab} ${activeTab === tab.id ? styles.explorerTabActive : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className={styles.tabNum}>{tab.num}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.explorerContent}>
            {/* Overview */}
            {showSection('overview') && (
              <div className={styles.sectionPanel}>
                <div className={styles.panelHeader}>
                  <span className={styles.sectionEyebrow}>01 / Overview</span>
                  <h2 className={styles.blockHeading}>Context, Challenge &amp; Goal</h2>
                </div>
                <div className={styles.editorialGrid}>
                  {project.businessContext && (
                    <div className={styles.editorialCard}>
                      <h3>Business Context</h3>
                      <p>{project.businessContext}</p>
                    </div>
                  )}
                  {project.challenge && (
                    <div className={styles.editorialCard}>
                      <h3>Challenge</h3>
                      <p>{project.challenge}</p>
                    </div>
                  )}
                  {project.objective && (
                    <div className={styles.editorialCard}>
                      <h3>Objective</h3>
                      <p>{project.objective}</p>
                    </div>
                  )}
                </div>

                {project.interactiveHighlights?.length > 0 && (
                  <div className={styles.highlightsBox}>
                    <h3>Key Experience Highlights</h3>
                    <ul className={styles.highlightsList}>
                      {project.interactiveHighlights.map(h => (
                        <li key={h} className={styles.highlightItem}>
                          <CheckIcon size={15} className={styles.checkGreen} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Strategy & UX */}
            {showSection('strategy') && (
              <div className={styles.sectionPanel}>
                <div className={styles.panelHeader}>
                  <span className={styles.sectionEyebrow}>02 / Strategy &amp; UX</span>
                  <h2 className={styles.blockHeading}>How the experience works</h2>
                </div>
                <div className={styles.editorialGridTwo}>
                  {project.strategy && (
                    <div className={styles.editorialCard}>
                      <h3>Product Strategy</h3>
                      <p>{project.strategy}</p>
                    </div>
                  )}
                  {project.ux && (
                    <div className={styles.editorialCard}>
                      <h3>UX / Information Architecture</h3>
                      <p>{project.ux}</p>
                    </div>
                  )}
                  {project.responsiveExperience && (
                    <div className={styles.editorialCard}>
                      <h3>Responsive Experience</h3>
                      <p>{project.responsiveExperience}</p>
                    </div>
                  )}
                  {project.decisions && (
                    <div className={styles.editorialCard}>
                      <h3>Important Decisions</h3>
                      <p>{project.decisions}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Visual System & Interactive Color Palette */}
            {showSection('visual') && (
              <div className={styles.sectionPanel}>
                <div className={styles.panelHeader}>
                  <span className={styles.sectionEyebrow}>03 / Visual System</span>
                  <h2 className={styles.blockHeading}>Direction &amp; Interactive Palette</h2>
                </div>

                {project.visualDirection && (
                  <p className={styles.leadParagraph}>{project.visualDirection}</p>
                )}

                {project.palette?.length > 0 && (
                  <div className={styles.paletteSection}>
                    <div className={styles.paletteTop}>
                      <h3>Brand Palette</h3>
                      <span className={styles.paletteHint}>Click any swatch to copy hex</span>
                    </div>
                    <div className={styles.paletteGrid}>
                      {project.palette.map(swatch => (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => handleCopyHex(swatch.hex)}
                          className={styles.paletteCard}
                          aria-label={`Copy ${swatch.name} color code ${swatch.hex}`}
                        >
                          <div
                            className={styles.paletteColor}
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className={styles.paletteMeta}>
                            <span className={styles.paletteName}>{swatch.name}</span>
                            <span className={styles.paletteHex}>
                              {copiedHex === swatch.hex ? (
                                <>
                                  <CheckIcon size={12} className={styles.checkGreen} />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <CopyIcon size={12} />
                                  <span>{swatch.hex}</span>
                                </>
                              )}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Build & Outcome */}
            {showSection('outcome') && (
              <div className={styles.sectionPanel}>
                <div className={styles.panelHeader}>
                  <span className={styles.sectionEyebrow}>04 / Build &amp; Outcome</span>
                  <h2 className={styles.blockHeading}>
                    {isOngoing ? 'Tech Stack & Launch Status' : 'Technology & Impact'}
                  </h2>
                </div>

                <div className={styles.outcomeGrid}>
                  {project.outcome && (
                    <div className={styles.editorialCard}>
                      <h3>{isOngoing ? 'Current Status' : 'Outcome / Intended Impact'}</h3>
                      <p>{project.outcome}</p>
                    </div>
                  )}

                  <div className={styles.editorialCard}>
                    <h3>Technology Stack</h3>
                    <ul className={styles.techList}>
                      {project.technology?.map(tech => (
                        <li key={tech} className={styles.techTag}>{tech}</li>
                      ))}
                    </ul>

                    <div className={styles.liveStatusBox}>
                      <span className={styles.metaLabel}>Live Website</span>
                      {project.url ? (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
                          <span>Visit {project.title}</span>
                          <span>&#8599;</span>
                        </a>
                      ) : (
                        <div className={styles.comingSoonCard}>
                          <div className={styles.comingSoonTitle}>
                            <ClockIcon size={16} />
                            <span>
                              {isOngoing ? 'Coming Soon — Ongoing Build' : 'Live Demo Available on Request'}
                            </span>
                          </div>
                          <p>
                            {isOngoing
                              ? 'This project is actively being developed. The live link will be published here once optimization and launch QA are finished.'
                              : 'Reach out directly on WhatsApp and I will share the live walkthrough link for this website right away.'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className={styles.nextProjectSection}>
        <div className={`container ${styles.nextProjectContainer}`}>
          <span className={styles.nextLabel}>
            {nextProject.status === 'ongoing' ? 'Up Next · Ongoing Project' : 'Next Case Study'}
          </span>
          <Link href={nextProject.slug} className={styles.nextLink}>
            <span className={styles.nextTitle}>{nextProject.title}</span>
            <span className={styles.nextArrow}>&rarr;</span>
          </Link>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && activeScreen && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} fullscreen screen viewer`}
          onClick={() => setLightboxOpen(false)}
        >
          <div className={styles.lightboxDialog} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxHeader}>
              <div>
                <span className={styles.lightboxTitle}>{project.title} · {activeScreen.label}</span>
                {screens.length > 1 && (
                  <span className={styles.lightboxCount}>
                    {activeScreenIdx + 1} / {screens.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className={styles.lightboxClose}
                aria-label="Close fullscreen preview"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className={styles.lightboxStage}>
              <Image
                src={activeScreen.src}
                alt={`${project.title} — ${activeScreen.label}`}
                fill
                style={{ objectFit: 'contain' }}
                sizes="100vw"
              />

              {screens.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className={`${styles.lightboxArrow} ${styles.lightboxPrev}`}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeftIcon size={24} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className={`${styles.lightboxArrow} ${styles.lightboxNext}`}
                    aria-label="Next screenshot"
                  >
                    <ChevronRightIcon size={24} />
                  </button>
                </>
              )}
            </div>

            {activeScreen.caption && (
              <p className={styles.lightboxCaption}>{activeScreen.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

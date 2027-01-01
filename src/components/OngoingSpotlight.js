"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ClockIcon, CubeIcon, LayersIcon, WhatsAppIcon } from './Icons';
import styles from './OngoingSpotlight.module.css';

export default function OngoingSpotlight({ project }) {
  const isOngoing = project.status === 'ongoing';
  const isEcosystem = project.layout === 'ecosystem';
  const screens = project.screens?.length
    ? project.screens
    : [{ src: project.coverImage, label: 'Preview', mode: 'desktop', caption: project.description }];

  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeScreen = screens[activeIndex] || screens[0];
  const isMobileSlide = activeScreen?.mode === 'mobile';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 4,
      y: (px - 0.5) * 4,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className={styles.spotlightWrapper}>
      <div className={styles.spotlightHeaderRow}>
        <div
          className={`${styles.statusBadge} ${
            isOngoing ? '' : isEcosystem ? styles.ecosystemBadge : styles.featuredBadge
          }`}
        >
          <span
            className={`${styles.pulseDot} ${
              isOngoing ? '' : isEcosystem ? styles.ecosystemDot : styles.featuredDot
            }`}
            aria-hidden="true"
          ></span>
          <span>
            {isOngoing
              ? 'Currently Building · Ongoing Project'
              : isEcosystem
                ? 'Featured App Development · Multi-App Ecosystem'
                : 'Featured Live Launch · Interactive 3D'}
          </span>
        </div>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.liveMetaLink}
          >
            <span>Open Live Project &#8599;</span>
          </a>
        ) : (
          <span className={styles.comingSoonMeta}>
            {isEcosystem ? <LayersIcon size={14} /> : <ClockIcon size={14} />}
            <span>{isEcosystem ? 'Demo Walkthrough on Request' : 'Live Link: Coming Soon'}</span>
          </span>
        )}
      </div>

      <article className={styles.card}>
        <div className={styles.infoCol}>
          <div className={styles.categoryLine}>
            {isEcosystem ? (
              <LayersIcon size={15} className={styles.cubeIcon} />
            ) : (
              <CubeIcon size={15} className={styles.cubeIcon} />
            )}
            <span>{project.category}</span>
          </div>

          <h3 className={styles.title}>{project.title}</h3>
          {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
          <p className={styles.description}>{project.description}</p>

          {project.tags && project.tags.length > 0 && (
            <ul className={styles.tagRow}>
              {project.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {/* Build progress bar only shown while ongoing */}
          {isOngoing && (
            <div className={styles.progressBox}>
              <div className={styles.progressTop}>
                <span className={styles.progressLabel}>Build Progress</span>
                <span className={styles.progressValue}>{project.overallProgress ?? 74}% Complete</span>
              </div>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuenow={project.overallProgress ?? 74}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Ongoing project build progress"
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${project.overallProgress ?? 74}%` }}
                />
              </div>
            </div>
          )}

          {/* Interactive Screen Toggle Pills */}
          {screens.length > 1 && (
            <div className={styles.switcherGroup}>
              <span className={styles.switcherHint}>Switch preview:</span>
              <div className={styles.switcherPills} role="tablist" aria-label="Featured project previews">
                {screens.map((screen, idx) => (
                  <button
                    key={screen.src}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    className={`${styles.pill} ${activeIndex === idx ? styles.pillActive : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={styles.actions}>
            <Link href={project.slug} className={styles.primaryBtn}>
              <span>
                {isOngoing
                  ? 'Explore Ongoing Build'
                  : isEcosystem
                    ? 'Explore App Case Study'
                    : 'Interactive Case Study'}
              </span>
              <span className={styles.arrow}>&rarr;</span>
            </Link>

            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveBtn}
              >
                <span>Visit Live Website</span>
                <span className={styles.arrowUp}>&#8599;</span>
              </a>
            ) : isEcosystem ? (
              <a
                href={`https://api.whatsapp.com/send?phone=919889338352&text=${encodeURIComponent(`Hi Prince, I saw the ${project.title} app ecosystem on xwaked.com and would like a demo walkthrough!`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveBtn}
              >
                <WhatsAppIcon size={15} />
                <span>Request App Demo</span>
              </a>
            ) : (
              <span className={styles.comingSoonPill} aria-label="Live website coming soon">
                <ClockIcon size={14} />
                <span>Live Site · Coming Soon</span>
              </span>
            )}
          </div>
        </div>

        <div className={styles.visualCol}>
          <Link
            href={project.slug}
            className={styles.previewLink}
            aria-label={`Explore case study for ${project.title}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {isMobileSlide ? (
              <div className={styles.mobileStageWrap}>
                <div
                  className={styles.mobileFrame}
                  style={{
                    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  }}
                >
                  <div className={styles.mobileSpeaker} aria-hidden="true"></div>
                  <div className={styles.mobileViewport}>
                    <Image
                      src={activeScreen.src}
                      alt={`${project.title} — ${activeScreen.label}`}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      sizes="260px"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={styles.browserFrame}
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                <div className={styles.browserBar}>
                  <div className={styles.browserDots}>
                    <span className={styles.dotRed}></span>
                    <span className={styles.dotYellow}></span>
                    <span className={styles.dotGreen}></span>
                  </div>
                  <div className={styles.browserUrl}>
                    <span>{project.title} · {activeScreen.label}</span>
                    <span className={isOngoing ? styles.urlBadgeDev : styles.urlBadge}>
                      {isOngoing ? 'In Dev' : isEcosystem ? 'App Suite' : 'Live'}
                    </span>
                  </div>
                </div>

                <div className={`${styles.imageStage} ${isEcosystem ? styles.imageStageEcosystem : ''}`}>
                  <Image
                    src={activeScreen.src}
                    alt={`${project.title} — ${activeScreen.label}`}
                    fill
                    priority
                    style={{ objectFit: 'cover', objectPosition: 'center top' }}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </div>
              </div>
            )}

            {activeScreen?.caption && (
              <p className={styles.previewCaption}>
                <strong>{activeScreen.label}:</strong> {activeScreen.caption}
              </p>
            )}
          </Link>
        </div>
      </article>
    </div>
  );
}

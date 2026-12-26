"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import OngoingSpotlight from '@/components/OngoingSpotlight';
import { ClockIcon, LayersIcon } from '@/components/Icons';
import styles from './page.module.css';

const filters = ["All", "Ongoing", "Professional", "Healthcare", "Retail", "Premium", "E-commerce"];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeScreens, setActiveScreens] = useState({});

  const ongoingProjects = projects.filter(p => p.status === 'ongoing');
  const completedProjects = projects.filter(p => p.status !== 'ongoing');

  const showSpotlight = activeFilter === "All" || activeFilter === "Ongoing";

  const filteredCompleted = activeFilter === "Ongoing"
    ? []
    : completedProjects.filter(project => {
        if (activeFilter === "All") return true;
        return project.filterTag === activeFilter;
      });

  const handleScreenSelect = (projectId, idx) => {
    setActiveScreens(prev => ({ ...prev, [projectId]: idx }));
  };

  return (
    <main className={styles.workPage}>
      
      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className={`container ${styles.headerContainer}`}>
          <span className={styles.eyebrow}>Portfolio &amp; Case Studies</span>
          <h1 className={styles.title}>Selected work</h1>
          <p className={styles.subtitle}>
            Explore active builds currently in progress alongside live websites shipped for clinics, firms, showrooms, and modern brands. Click any project for an interactive case study walkthrough.
          </p>
        </div>
      </header>

      {/* Filters */}
      <div className={styles.filterSection}>
        <div className={`container ${styles.filterContainer}`}>
          <ul className={styles.filterList}>
            {filters.map(filter => {
              const isOngoing = filter === "Ongoing";
              const count = filter === "All"
                ? projects.length
                : filter === "Ongoing"
                  ? ongoingProjects.length
                  : completedProjects.filter(p => p.filterTag === filter).length;

              return (
                <li key={filter}>
                  <button
                    className={`${styles.filterButton} ${activeFilter === filter ? styles.active : ''} ${isOngoing ? styles.ongoingFilter : ''}`}
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={activeFilter === filter}
                  >
                    {isOngoing && <span className={styles.filterDot} aria-hidden="true"></span>}
                    <span>{filter}</span>
                    <span className={styles.filterCount}>{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Projects List */}
      <section className={styles.projectsGrid}>
        <div className={`container ${styles.gridContainer}`}>

          {/* Ongoing Project Spotlight at the top */}
          {showSpotlight && ongoingProjects.map(project => (
            <OngoingSpotlight key={project.id} project={project} />
          ))}

          {/* Completed Projects Section Heading when showing All */}
          {activeFilter === "All" && filteredCompleted.length > 0 && (
            <div className={styles.sectionDivider}>
              <h2 className={styles.dividerTitle}>Live &amp; Shipped Projects</h2>
              <span className={styles.dividerCount}>{filteredCompleted.length} Completed</span>
            </div>
          )}

          {filteredCompleted.map((project) => {
            const screens = project.screens?.length
              ? project.screens
              : project.coverImage
                ? [{ src: project.coverImage, label: 'Desktop View', mode: 'desktop' }]
                : [];
            const currentIdx = activeScreens[project.id] || 0;
            const currentScreen = screens[currentIdx] || screens[0];

            return (
              <div key={project.id} className={styles.projectCard}>
                
                <div className={styles.projectMeta}>
                  <div className={styles.metaTop}>
                    <h2 className={styles.projectName}>{project.title}</h2>
                    <div className={styles.categoryRow}>
                      <span className={styles.projectCategory}>{project.category}</span>
                      {screens.length > 1 && (
                        <span className={styles.screenCount}>
                          <LayersIcon size={12} />
                          <span>{screens.length} views</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <p className={styles.projectDescription}>{project.description}</p>
                  
                  <div className={styles.projectActions}>
                    <Link href={project.slug} className={styles.primaryAction}>
                      Interactive Case Study <span className={styles.arrow}>&rarr;</span>
                    </Link>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
                        Visit Live Website <span className={styles.arrowUp}>&#8599;</span>
                      </a>
                    ) : (
                      <span className={styles.comingSoonTag}>
                        <ClockIcon size={14} />
                        <span>Coming Soon</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick screen toggle pills for multi-screen projects */}
                {screens.length > 1 && (
                  <div className={styles.screenSwitcher}>
                    {screens.map((screen, sIdx) => (
                      <button
                        key={screen.src}
                        type="button"
                        onClick={() => handleScreenSelect(project.id, sIdx)}
                        className={`${styles.screenPill} ${currentIdx === sIdx ? styles.screenPillActive : ''}`}
                      >
                        {screen.label}
                      </button>
                    ))}
                  </div>
                )}
                
                <div className={styles.visualWrapper}>
                  <Link href={project.slug} className={styles.imageLink} aria-label={`View case study for ${project.title}`}>
                    <div className={styles.imagePlaceholder}>
                      {currentScreen?.src ? (
                        <Image 
                          src={currentScreen.src} 
                          alt={`${project.title} — ${currentScreen.label}`}
                          fill
                          style={{
                            objectFit: currentScreen.mode === 'mobile' ? 'contain' : 'cover',
                            objectPosition: 'center top',
                          }}
                          sizes="(max-width: 1024px) 100vw, 90vw"
                        />
                      ) : (
                        <span className={styles.placeholderText}>
                          {project.title} Preview
                        </span>
                      )}
                    </div>
                  </Link>
                </div>
                
              </div>
            );
          })}

          {!showSpotlight && filteredCompleted.length === 0 && (
            <div className={styles.emptyState}>
              <p>No projects found for this category.</p>
              <button onClick={() => setActiveFilter("All")} className="btn-secondary">
                View all projects
              </button>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}

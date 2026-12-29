import Link from 'next/link';
import Image from 'next/image';
import Section from './Section';
import OngoingSpotlight from './OngoingSpotlight';
import { projects } from '@/data/projects';
import { WhatsAppIcon } from './Icons';
import styles from './WorkSection.module.css';

export default function WorkSection() {
  const spotlightProject = projects.find(p => p.featured || p.status === 'ongoing');
  const flagshipProjects = projects
    .filter(p => p.tier === 1 && p.id !== spotlightProject?.id)
    .slice(0, 4);

  const supportingProjects = projects.filter(
    p => p.id !== spotlightProject?.id && !flagshipProjects.some(fp => fp.id === p.id)
  );

  return (
    <Section id="work" className={styles.workSection}>
      
      <div className={styles.header}>
        <h2 className={styles.title}>Selected work</h2>
        <p className={styles.subtitle}>
          Live websites and interactive experiences across 3D fashion, dental &amp; healthcare clinics, fine dining, accounting firms, interiors, and retail showrooms.
        </p>
      </div>

      {/* Featured / Ongoing Project Spotlight — Always on top */}
      {spotlightProject && <OngoingSpotlight project={spotlightProject} />}

      {/* Completed Flagship Projects */}
      <div className={styles.projects}>
        {flagshipProjects.map((project, idx) => {
          const isReversed = idx % 2 !== 0;
          
          return (
            <div key={project.id} className={`${styles.projectRow} ${isReversed ? styles.reversed : ''}`}>
              
              <div className={styles.textContent}>
                <span className={styles.projectNumber}>0{idx + 1}</span>
                <p className={styles.category}>{project.category}</p>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                
                <div className={styles.actions}>
                  <Link href={project.slug} className={styles.primaryAction}>
                    Interactive case study <span className={styles.arrow}>&rarr;</span>
                  </Link>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
                      Visit Live Website <span className={styles.arrowUp}>&#8599;</span>
                    </a>
                  ) : (
                    <a
                      href={`https://api.whatsapp.com/send?phone=919889338352&text=${encodeURIComponent(`Hi Prince, please share the live demo link for the ${project.title} website!`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.comingSoonInline}
                    >
                      <WhatsAppIcon size={14} />
                      <span>Request Live Link</span>
                    </a>
                  )}
                </div>
              </div>

              <div className={styles.visualContent}>
                <Link href={project.slug} className={styles.imageLink} aria-label={`View case study for ${project.title}`}>
                  <div className={styles.imagePlaceholder}>
                    {project.coverImage && (
                      <Image 
                        src={project.coverImage} 
                        alt={`${project.title} website preview`}
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    )}
                  </div>
                </Link>
              </div>

            </div>
          );
        })}
      </div>

      {/* Supporting Work Section / Final CTA */}
      <div className={styles.footer}>
        <div className={styles.supportingWork}>
          <p className={styles.supportingTitle}>More projects ({supportingProjects.length})</p>
          <ul className={styles.supportingList}>
            {supportingProjects.map(project => (
              <li key={project.id}>
                <Link href={project.slug} className={styles.supportingLink}>
                  {project.title} <span className={styles.dim}>&mdash; {project.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div className={styles.viewAllWrapper}>
          <Link href="/work" className="btn-primary">
            View all {projects.length} projects &rarr;
          </Link>
        </div>
      </div>

    </Section>
  );
}

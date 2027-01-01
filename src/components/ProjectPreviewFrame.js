import Image from 'next/image';
import styles from './ProjectPreviewFrame.module.css';

const BACKDROP_MAP = {
  'city-express': 'linear-gradient(145deg, #EEF6F0 0%, #FBF5DF 100%)',
  'atelier-kora': 'linear-gradient(145deg, #F3ECE0 0%, #E7DDD0 100%)',
  'agrawal-dental': 'linear-gradient(145deg, #EEF4FF 0%, #E1F5EE 100%)',
  'gourmet-noir': 'linear-gradient(145deg, #211A15 0%, #14110F 100%)',
  'taxpex': 'linear-gradient(145deg, #EDF1F8 0%, #E2E8F0 100%)',
  'interior-design': 'linear-gradient(145deg, #F1ECE6 0%, #E5DDD4 100%)',
  'jk-hospital': 'linear-gradient(145deg, #E8F4FD 0%, #DCECF8 100%)',
  'tiles-shop': 'linear-gradient(145deg, #EFEBE6 0%, #E3DBD2 100%)',
  'devaksa': 'linear-gradient(145deg, #ECEDF0 0%, #DFE2E7 100%)',
  'luckoptic': 'linear-gradient(145deg, #EFEFEF 0%, #E2E2E2 100%)',
  'ecommerce': 'linear-gradient(145deg, #EEF7F0 0%, #E1F0E4 100%)',
};

export default function ProjectPreviewFrame({
  project,
  src,
  alt,
  mode = 'desktop',
  sizes = '(max-width: 1024px) 100vw, 60vw',
  priority = false,
  compact = false,
}) {
  const imageSrc = src || project.coverImage;
  const imageAlt = alt || `${project.title} website preview`;
  const isDarkBackdrop = project.id === 'gourmet-noir';
  const isOngoing = project.status === 'ongoing';
  const backdrop = BACKDROP_MAP[project.id] || 'linear-gradient(145deg, #F1F1EE 0%, #E6E6E1 100%)';

  const headerTitle = project.subtitle
    ? `${project.title} · ${project.subtitle}`
    : `${project.title} · ${project.category}`;

  return (
    <div
      className={`${styles.stage} ${compact ? styles.stageCompact : ''} ${mode === 'mobile' ? styles.stageMobile : ''}`}
      style={{ background: backdrop }}
    >
      {mode === 'mobile' ? (
        <div className={styles.phoneFrame}>
          <div className={styles.phoneNotch} aria-hidden="true"></div>
          <div className={styles.phoneScreen}>
            {imageSrc && (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority={priority}
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                sizes="260px"
              />
            )}
          </div>
        </div>
      ) : (
        <div className={`${styles.browserFrame} ${isDarkBackdrop ? styles.browserFrameDark : ''}`}>
          <div className={`${styles.browserBar} ${isDarkBackdrop ? styles.browserBarDark : ''}`}>
            <div className={styles.dots} aria-hidden="true">
              <span className={styles.dotRed}></span>
              <span className={styles.dotYellow}></span>
              <span className={styles.dotGreen}></span>
            </div>

            <div className={`${styles.urlBar} ${isDarkBackdrop ? styles.urlBarDark : ''}`}>
              <span className={styles.urlText}>{headerTitle}</span>
            </div>

            <span
              className={`${styles.statusPill} ${
                isOngoing
                  ? styles.statusDev
                  : project.url
                    ? (isDarkBackdrop ? styles.statusLiveDark : styles.statusLive)
                    : styles.statusPreview
              }`}
            >
              {isOngoing ? 'In Dev' : project.url ? 'Live' : 'Preview'}
            </span>
          </div>

          <div className={styles.screenArea}>
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority={priority}
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                sizes={sizes}
              />
            ) : (
              <div className={styles.fallback}>{project.title}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

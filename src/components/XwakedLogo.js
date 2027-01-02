import styles from './XwakedLogo.module.css';

export default function XwakedLogo({
  variant = 'light', // 'light' (for light bg) | 'dark' (for dark bg)
  size = 'md',       // 'sm' | 'md' | 'lg'
  showBadge = false,
  className = '',
}) {
  const isDark = variant === 'dark';
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 32;
  const maskId = `xwaked-cut-${variant}-${size}`;

  return (
    <span className={`${styles.brand} ${styles[size]} ${isDark ? styles.dark : styles.light} ${className}`}>
      <span className={styles.markWrap} aria-hidden="true">
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.markSvg}
        >
          <defs>
            <mask id={maskId}>
              <rect x="-220" y="-220" width="440" height="440" fill="white" />
              <path
                d="M 54 -146 L 138 -146 Q 150 -146 143 -135 L -52 135 Q -60 146 -72 146 L -138 146 Q -150 146 -143 135 L 44 -135 Q 50 -146 54 -146 Z"
                fill="black"
                stroke="black"
                strokeWidth="34"
                strokeLinejoin="round"
              />
            </mask>
          </defs>

          <rect
            width="512"
            height="512"
            rx="128"
            fill={isDark ? '#141613' : '#0C0D0C'}
          />
          <rect
            x="10"
            y="10"
            width="492"
            height="492"
            rx="120"
            fill="none"
            stroke="#C8FA4B"
            strokeOpacity="0.22"
            strokeWidth="12"
          />

          <g transform="translate(256, 256) scale(1.02)">
            <g mask={`url(#${maskId})`}>
              <path
                d="M -140 -146 L -60 -146 Q -48 -146 -40 -135 L 146 135 Q 152 146 140 146 L 60 146 Q 48 146 40 135 L -146 -135 Q -152 -146 -140 -146 Z"
                fill="#FFFFFF"
              />
            </g>
            <path
              d="M 60 -146 L 140 -146 Q 152 -146 144 -135 L -48 135 Q -56 146 -68 146 L -140 146 Q -152 146 -144 135 L 48 -135 Q 54 -146 60 -146 Z"
              fill="#C8FA4B"
            />
            <polygon points="0,-24 16,0 0,24 -16,0" fill="#0C0D0C" />
          </g>
        </svg>
      </span>

      <span className={styles.textGroup}>
        <span className={styles.wordmark}>
          xwaked<span className={styles.dot}>.</span>
        </span>
        {showBadge && (
          <span className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true"></span>
            <span>Digital Agency</span>
          </span>
        )}
      </span>
    </span>
  );
}

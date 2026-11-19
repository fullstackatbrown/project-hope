import Image from 'next/image';

import siteLogo from '@/public/site-logo.png';
import styles from './team.module.css';

const email = 'hope@brown.edu';
const instagram = 'https://www.instagram.com/hopeatbrown/';

export default function TeamFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <Image src={siteLogo} alt="" sizes="(max-width: 40rem) 74px, 172px" />
          <span>HOPE at Brown</span>
        </div>
        <address className={styles.footerContact}>
          <a href={`mailto:${email}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {email}
          </a>
          <p>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Providence, RI 02912
          </p>
        </address>
        <nav className={styles.footerLinks} aria-label="Footer">
          <a href={instagram}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Our Instagram
          </a>
          <a href={`mailto:${email}`}>Contact Us</a>
        </nav>
      </div>
    </footer>
  );
}

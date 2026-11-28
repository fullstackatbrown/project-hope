import Link from 'next/link';
import Image from 'next/image';

import siteLogo from '../public/site-logo.png'

export default function Footer() {
  return (
      <footer className="home-footer">
        <div className="home-footer-brand">
          <div className="home-footer-logo">
            <Image src={siteLogo} alt="HOPE Logo" />
          </div>
          <span className="home-footer-brand-name">HOPE at Brown</span>
        </div>
        <div className="home-footer-contact">
          <p>
            <svg className="home-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            example@gmail.com
          </p>
          <p>
            <svg className="home-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            Providence, RI 02912
          </p>
          <p>
            <svg className="home-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L19 16l-2 3a2 2 0 0 1-2 .5A16 16 0 0 1 4.5 8 2 2 0 0 1 5 4Z" />
            </svg>
            491-XXX-XXXX
          </p>
        </div>
        <nav className="home-footer-links">
          <Link href="/news">NEWS</Link>
          <Link href="/join">Get Involved</Link>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Our Instagram</a>
          <Link href="/contact">Contact Us</Link>
        </nav>
      </footer>
  );
}

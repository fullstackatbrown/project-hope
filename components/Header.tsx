import Link from 'next/link';
import Image from 'next/image';

import siteLogo from '../public/site-logo.png'

const navLinks = [
  { label: "Home", href: "/", class: "header-link" },
  { label: "Meet Our Team", href: "/meet-our-team", class: "header-link" },
  { label: "Our Story", href: "/our-story", class: "header-link" },
  { label: "Resources", href: "/resources", class: "header-link" },
  { label: "Join Us", href: "/join", class: "header-link header-button" },
];

type HeaderProps = {
  currentPath?: string;
  // Float the header over the page's hero image
  overlay?: boolean;
};

export default function Header({ currentPath, overlay = false }: HeaderProps) {
  return (
    <header className={overlay ? "site-header site-header-overlay" : "site-header"}>
      <Link href="/" className="site-logo">
        <Image
          src={siteLogo}
          alt="HOPE at Brown home"
          sizes="(max-width: 48rem) 44px, 58px"
        />
      </Link>
      <nav aria-label="Main navigation">
        <ul className="nav-list">
          { navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={link.class} aria-current={link.href === currentPath ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

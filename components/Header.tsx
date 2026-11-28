import Link from 'next/link';
import Image from 'next/image';

import siteLogo from '../public/site-logo.png'

export default function Header({ currentPath = "/" }: { currentPath?: string }) {

  const navLinks = [
    { label: "Home", href: "/", class: "header-link" },
    { label: "About", href: "/about", class: "header-link" },
    { label: "Meet Our Team", href: "/meet-our-team", class: "header-link" },
    { label: "Storytelling", href: "/storytelling", class: "header-link" },
    { label: "Resources", href: "/resources", class: "header-link" },
    { label: "Join Us", href: "/join", class: "header-link header-button" },
  ];

  return (
    <header className="site-header">
      <div className="site-logo">
        <Image
          src={siteLogo}
          alt="HOPE Logo"
          sizes="(max-width: 40rem) 44px, 62px"
        />
      </div>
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

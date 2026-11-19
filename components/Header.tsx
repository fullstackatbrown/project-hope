import Link from 'next/link';
import Image from 'next/image';

import siteLogo from '../public/site-logo.png'

export default function Header({ currentPath = "/" }: { currentPath?: string }) {

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Meet Our Team", href: "/meet-our-team" },
    { label: "Storytelling", href: "/storytelling" },
    { label: "Resources", href: "/resources" },
    { label: "Join Us", href: "/join" },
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
              <Link href={link.href} aria-current={link.href === currentPath ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

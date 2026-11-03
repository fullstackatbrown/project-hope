import Link from 'next/link';
import Image from 'next/image';

import siteLogo from '../public/site-logo.png'

export default function Header() {

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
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
        />
      </div>
      <nav>
        <ul className="nav-list">
          { navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
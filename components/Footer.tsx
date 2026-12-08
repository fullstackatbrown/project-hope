import Link from 'next/link';
import Image from 'next/image';

import ButtonLink from './ButtonLink';
import { getSiteSettings } from '@/sanity/content';
import siteLogo from '../public/site-logo.png'
import envelopeIcon from '../public/icons/envelope.svg'
import markerIcon from '../public/icons/marker.svg'
import phoneIcon from '../public/icons/phone.svg'

export default async function Footer() {
  const { email, location, phone, instagramUrl } = await getSiteSettings();

  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Image src={siteLogo} alt="" sizes="159px" />
        <span>HOPE at Brown</span>
      </div>
      <div className="site-footer-contact">
        {email && <p><Image src={envelopeIcon} alt="Email:" />{email}</p>}
        {location && <p><Image src={markerIcon} alt="Location:" />{location}</p>}
        {phone && <p><Image src={phoneIcon} alt="Phone:" />{phone}</p>}
      </div>
      <nav className="site-footer-links" aria-label="Footer">
        <Link href="/#news">NEWS</Link>
        <Link href="/join">Get Involved</Link>
        {instagramUrl && <ButtonLink href={instagramUrl} className="">Our Instagram</ButtonLink>}
        <Link href="/join#contact-form">Contact Us</Link>
      </nav>
    </footer>
  );
}

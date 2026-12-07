import Link from 'next/link';
import Image from 'next/image';

import ButtonLink from './ButtonLink';
import { CONTACT_EMAIL, CONTACT_LOCATION, CONTACT_PHONE, INSTAGRAM_URL } from '@/app/constants';
import siteLogo from '../public/site-logo.png'
import envelopeIcon from '../public/icons/envelope.svg'
import markerIcon from '../public/icons/marker.svg'
import phoneIcon from '../public/icons/phone.svg'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Image src={siteLogo} alt="" sizes="159px" />
        <span>HOPE at Brown</span>
      </div>
      <div className="site-footer-contact">
        <p><Image src={envelopeIcon} alt="Email:" />{CONTACT_EMAIL}</p>
        <p><Image src={markerIcon} alt="Location:" />{CONTACT_LOCATION}</p>
        <p><Image src={phoneIcon} alt="Phone:" />{CONTACT_PHONE}</p>
      </div>
      <nav className="site-footer-links" aria-label="Footer">
        <Link href="/#news">NEWS</Link>
        <Link href="/join">Get Involved</Link>
        <ButtonLink href={INSTAGRAM_URL} className="">Our Instagram</ButtonLink>
        <Link href="/join#contact-form">Contact Us</Link>
      </nav>
    </footer>
  );
}

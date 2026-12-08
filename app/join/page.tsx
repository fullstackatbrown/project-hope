import type { Metadata } from 'next';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ButtonLink from '@/components/ButtonLink';
import { getJoinContent, getSiteSettings } from '@/sanity/content';
import type { SiteSettings } from '@/sanity/default-content';
import styles from './join.module.css';
import instagramIcon from '../../public/icons/instagram.svg'
import slackIcon from '../../public/icons/slack.svg'
import youtubeIcon from '../../public/icons/youtube.svg'

export const metadata: Metadata = {
  title: 'Join Us | HOPE at Brown',
  description: 'Get involved with HOPE at Brown: contact us, come to an event, join the mailing list or donate.',
};

// 'https://www.instagram.com/hopeatbrown/' becomes 'hopeatbrown'
function getHandle(profileUrl: string) {
  return new URL(profileUrl).pathname.split('/')[1] ?? '';
}

function getSocialLinks({ instagramUrl, youtubeUrl, slackUrl }: SiteSettings) {
  const links = [];
  if (instagramUrl) {
    const handle = getHandle(instagramUrl);
    links.push({ name: 'Instagram', label: handle ? `@${handle}` : 'Our Instagram', url: instagramUrl, icon: instagramIcon });
  }
  if (youtubeUrl) {
    const handle = getHandle(youtubeUrl);
    links.push({ name: 'YouTube', label: handle.startsWith('@') ? handle : 'Our YouTube', url: youtubeUrl, icon: youtubeIcon });
  }
  if (slackUrl) links.push({ name: 'Slack', label: 'Join our Slack', url: slackUrl, icon: slackIcon });
  return links;
}

// Google Forms only allows itself to be framed with this parameter
function getEmbedUrl(formUrl: string) {
  const url = new URL(formUrl);
  url.searchParams.set('embedded', 'true');
  return url.href;
}

export default async function JoinPage() {
  const [join, settings] = await Promise.all([getJoinContent(), getSiteSettings()]);
  const socialLinks = getSocialLinks(settings);

  return (
    <>
      <Header currentPath="/join" />
      <main className={styles.main}>
        <h1 className="page-title">Join Us</h1>
        <div className={styles.columns}>
          <section id="contact-form" className={styles.form} aria-label="Contact form">
            <p className="body-text">{join.formText}</p>
            {join.formUrl ? (
              <iframe src={getEmbedUrl(join.formUrl)} title="HOPE contact form" />
            ) : (
              <div className={styles.formPlaceholder}>
                <p className="body-text">Our contact form is coming soon.</p>
              </div>
            )}
            <div className={styles.formButtons}>
              <ButtonLink href={join.formUrl}>Open form in new tab</ButtonLink>
              {/* An embedded form has its own submit button, which this page can't press */}
              {!join.formUrl && (
                <button type="button" className="button button-filled" disabled>Submit</button>
              )}
            </div>
          </section>

          <div className={styles.side}>
            <section>
              <p className="body-text">{join.eventsText}</p>
              <ButtonLink href="/#events">Events Calendar</ButtonLink>
            </section>
            <section>
              <p className="body-text">{join.mailingListText}</p>
              <ButtonLink href="/#newsletter">Mailing List Form</ButtonLink>
            </section>
            <section>
              <p className="body-text">{join.donateText}</p>
              <ButtonLink href={join.fundInfoUrl}>Learn more about the fund</ButtonLink>
              <ButtonLink href={join.donateUrl}>Donate</ButtonLink>
            </section>
            {socialLinks.length > 0 && (
              <section className={styles.social}>
                <h2 className="section-heading">Follow Us</h2>
                <ul>
                  {socialLinks.map(({ name, label, url, icon }) => (
                    <li key={name}>
                      <ButtonLink href={url} className={styles.socialLink}>
                        <Image src={icon} alt={name} />
                        {label}
                      </ButtonLink>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

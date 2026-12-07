import type { Metadata } from 'next';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ButtonLink from '@/components/ButtonLink';
import {
  DONATE_URL,
  FUND_INFO_URL,
  INSTAGRAM_URL,
  JOIN_FORM_URL,
  SLACK_URL,
  YOUTUBE_URL,
} from '../constants';
import styles from './join.module.css';
import instagramIcon from '../../public/icons/instagram.svg'
import slackIcon from '../../public/icons/slack.svg'
import youtubeIcon from '../../public/icons/youtube.svg'

export const metadata: Metadata = {
  title: 'Join Us | HOPE at Brown',
  description: 'Get involved with HOPE at Brown: contact us, come to an event, join the mailing list or donate.',
};

const socialLinks = [
  { name: 'Instagram', handle: '@hopeatbrown', url: INSTAGRAM_URL, icon: instagramIcon },
  { name: 'YouTube', handle: '@RIHomelessAdvocacyProject', url: YOUTUBE_URL, icon: youtubeIcon },
  { name: 'Slack', handle: 'Join our Slack', url: SLACK_URL, icon: slackIcon },
];

// Google Forms only allows itself to be framed with this parameter
function getEmbedUrl(formUrl: string) {
  const url = new URL(formUrl);
  url.searchParams.set('embedded', 'true');
  return url.href;
}

export default function JoinPage() {
  return (
    <>
      <Header currentPath="/join" />
      <main className={styles.main}>
        <h1 className="page-title">Join Us</h1>
        <div className={styles.columns}>
          <section id="contact-form" className={styles.form} aria-label="Contact form">
            <p className="body-text">
              Interested in our work and want to get involved? Fill out the contact form and one of our
              board members will reach out to you!
            </p>
            {JOIN_FORM_URL ? (
              <iframe src={getEmbedUrl(JOIN_FORM_URL)} title="HOPE contact form" />
            ) : (
              <div className={styles.formPlaceholder}>
                <p className="body-text">Our contact form is coming soon.</p>
              </div>
            )}
            <div className={styles.formButtons}>
              <ButtonLink href={JOIN_FORM_URL}>Open form in new tab</ButtonLink>
              {/* An embedded form has its own submit button, which this page can't press */}
              {!JOIN_FORM_URL && (
                <button type="button" className="button button-filled" disabled>Submit</button>
              )}
            </div>
          </section>

          <div className={styles.side}>
            <section>
              <p className="body-text">
                Join events and meet with our members to learn more about what we do and our current
                opportunities to get involved.
              </p>
              <ButtonLink href="/#events">Events Calendar</ButtonLink>
            </section>
            <section>
              <p className="body-text">Join our mailing list to stay up to date!</p>
              <ButtonLink href="/#newsletter">Mailing List Form</ButtonLink>
            </section>
            <section>
              <p className="body-text">
                Donate to our [enter fund name] fund. This fund is used to support the RI community with
                housing, grocery, and other needs.
              </p>
              <ButtonLink href={FUND_INFO_URL}>Learn more about the fund</ButtonLink>
              <ButtonLink href={DONATE_URL}>Donate</ButtonLink>
            </section>
            <section className={styles.social}>
              <h2 className="section-heading">Follow Us</h2>
              <ul>
                {socialLinks.map(({ name, handle, url, icon }) => (
                  <li key={name}>
                    <ButtonLink href={url} className={styles.socialLink}>
                      <Image src={icon} alt={name} />
                      {handle}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

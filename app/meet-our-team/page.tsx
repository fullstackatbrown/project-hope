import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getTeamContent } from '@/sanity/content';
import styles from './team.module.css';
import plusDarkIcon from '../../public/icons/plus-dark.svg'
import plusLightIcon from '../../public/icons/plus-light.svg'

export const metadata: Metadata = {
  title: 'Meet Our Team | HOPE at Brown',
  description: 'Meet the student leaders and teams behind HOPE at Brown.',
};

export default async function MeetOurTeamPage() {
  const { leadershipSummary, teamGroups } = await getTeamContent();

  return (
    <>
      <Header currentPath="/meet-our-team" />
      <main className={styles.main}>
        <div className={styles.diagram}>
          <h1 className={`page-title ${styles.title}`}><span>Meet Our Team</span></h1>
          <section className={styles.leadership} aria-labelledby="leadership-title">
            <div className={styles.leadershipHouse}>
              <h2 id="leadership-title">Leadership</h2>
              <p>{leadershipSummary}</p>
              <Link
                href="/meet-our-team/leadership"
                className={styles.leadershipLink}
                aria-label="Learn more about Leadership"
              >
                Learn More <span aria-hidden="true">+</span>
              </Link>
            </div>
          </section>
          {teamGroups.map((group) => (
            <section
              key={group.id}
              className={styles.group}
              data-group={group.id}
              aria-labelledby={`${group.id}-title`}
            >
              <h2 id={`${group.id}-title`}>{group.title}</h2>
              <ul>
                {group.teams.map((team) => (
                  <li key={team.id} className={styles.teamCard}>
                    <h3>{team.title}</h3>
                    <p className="body-text">{team.summary}</p>
                    <Link
                      href={`/meet-our-team/leadership#${team.id}`}
                      className={styles.teamLink}
                      aria-label={`Learn more about ${team.title}`}
                    >
                      <Image src={group.id === 'behind-the-scenes' ? plusLightIcon : plusDarkIcon} alt="" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

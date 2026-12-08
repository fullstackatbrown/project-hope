import type { Metadata } from 'next';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getTeamContent } from '@/sanity/content';
import type { Leader, TeamEntry, TeamGroup } from '../team-content';
import styles from './leadership.module.css';

export const metadata: Metadata = {
  title: 'Leadership | HOPE at Brown',
  description: 'Meet the student leaders of HOPE at Brown and learn what each team does.',
};

function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <li className={styles.leader} data-reveal="rise">
      <div className={styles.portrait}>
        {leader.photo && <Image src={leader.photo} alt="" fill sizes="265px" />}
      </div>
      <div className={styles.leaderInfo}>
        <h2>{leader.name}</h2>
        <div className={styles.leaderText}>
          <h3>{leader.position}</h3>
          {leader.bio && <p>{leader.bio}</p>}
          {leader.email && <a href={`mailto:${leader.email}`}>{leader.email}</a>}
        </div>
      </div>
    </li>
  );
}

function TeamSection({ team, groupId }: { team: TeamEntry; groupId: TeamGroup['id'] }) {
  return (
    <section id={team.id} className={styles.team} data-group={groupId}>
      <div className={styles.teamText} data-reveal="rise">
        <h2 className="section-heading"><span><span>{team.title} Team</span></span></h2>
        <p className="body-text">{team.description}</p>
      </div>
      <figure className={styles.teamFigure}>
        <div className={styles.teamPhoto} data-reveal="roof">
          {team.photo && <Image src={team.photo} alt={team.photoAlt ?? ''} fill sizes="(max-width: 64rem) 100vw, 57vw" />}
        </div>
        {team.leads.length > 0 && (
          <figcaption>
            Team {team.leads.length === 1 ? 'Lead' : 'Leads'}:<br />
            {team.leads.join(', ')}
          </figcaption>
        )}
      </figure>
    </section>
  );
}

export default async function LeadershipPage() {
  const { leaders, teamGroups } = await getTeamContent();

  return (
    <>
      <Header />
      <main>
        <div className={styles.leaders}>
          <h1 className="page-title">Leadership</h1>
          <ul>
            {leaders.map((leader, index) => <LeaderCard key={index} leader={leader} />)}
          </ul>
        </div>
        {teamGroups.map((group) =>
          group.teams.map((team) => <TeamSection key={team.id} team={team} groupId={group.id} />),
        )}
      </main>
      <div className={styles.footer}>
        <Footer />
      </div>
    </>
  );
}

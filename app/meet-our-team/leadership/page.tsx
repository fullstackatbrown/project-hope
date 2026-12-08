import type { Metadata } from 'next';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { leaders, teams, type Leader } from '../team-content';
import styles from './leadership.module.css';

export const metadata: Metadata = {
  title: 'Leadership | HOPE at Brown',
  description: 'Meet the student leaders of HOPE at Brown and learn what each team does.',
};

type TeamWithGroup = (typeof teams)[number];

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

function TeamSection({ team }: { team: TeamWithGroup }) {
  return (
    <section id={team.id} className={styles.team} data-group={team.groupId}>
      <div className={styles.teamText} data-reveal="rise">
        <h2 className="section-heading"><span><span>{team.title} Team</span></span></h2>
        <p className="body-text">{team.description}</p>
      </div>
      <figure className={styles.teamFigure}>
        <div className={styles.teamPhoto} data-reveal="roof">
          {team.photo && <Image src={team.photo} alt={team.photoAlt ?? ''} fill sizes="(max-width: 64rem) 100vw, 57vw" />}
        </div>
        <figcaption>
          Team {team.leads.length === 1 ? 'Lead' : 'Leads'}:<br />
          {team.leads.join(', ')}
        </figcaption>
      </figure>
    </section>
  );
}

export default function LeadershipPage() {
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
        {teams.map((team) => <TeamSection key={team.id} team={team} />)}
      </main>
      <div className={styles.footer}>
        <Footer />
      </div>
    </>
  );
}

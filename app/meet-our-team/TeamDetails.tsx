import Image from 'next/image';

import type { Leader, TeamContent, TeamEntry, TeamGroup } from './team-content';
import styles from './details.module.css';

function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <li className={styles.leader} data-reveal="rise">
      <div className={styles.portrait}>
        {leader.photo && <Image src={leader.photo} alt="" fill sizes="265px" />}
      </div>
      <div className={styles.leaderInfo}>
        <h3>{leader.name}</h3>
        <div className={styles.leaderText}>
          <h4>{leader.position}</h4>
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

// The leaders and a section for each team, which the houses above link to
export default function TeamDetails({ leaders, teamGroups }: Pick<TeamContent, 'leaders' | 'teamGroups'>) {
  return (
    <>
      <div id="leadership" className={styles.leaders}>
        <h2 className="page-title">Leadership</h2>
        <ul>
          {leaders.map((leader, index) => <LeaderCard key={index} leader={leader} />)}
        </ul>
      </div>
      {/* The sections alternate sides, so keep them in an element of their own */}
      <div>
        {teamGroups.map((group) =>
          group.teams.map((team) => <TeamSection key={team.id} team={team} groupId={group.id} />),
        )}
      </div>
    </>
  );
}

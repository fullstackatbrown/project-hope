import type { Metadata } from 'next';

import Header from '@/components/Header';
import { TeamDetailButton, TeamDetails } from './TeamDetails';
import TeamFooter from './TeamFooter';
import { leadership, teamGroups, type TeamEntry } from './team-content';
import styles from './team.module.css';

export const metadata: Metadata = {
  title: 'Meet Our Team | HOPE at Brown',
  description: 'Meet the student leaders and teams behind HOPE at Brown.',
};

function TeamCard({ team }: { team: TeamEntry }) {
  return (
    <li className={styles.teamCard}>
      <div className={styles.cardHeading}>
        <h3>{team.title}</h3>
        <TeamDetailButton title={team.title} details={team.details} />
      </div>
      <p>{team.summary}</p>
    </li>
  );
}

export default function MeetOurTeamPage() {
  const hasDraftSummaries = teamGroups.some(({ teams }) =>
    teams.some(({ summaryDraft }) => summaryDraft),
  );

  return (
    <div className={styles.page}>
      <Header currentPath="/meet-our-team" />
      <main className={styles.main}>
        <TeamDetails>
          <div className={styles.diagram}>
            <h1 className={styles.title}><span>Meet Our Team</span></h1>
            <section className={styles.leadership} aria-labelledby="leadership-title">
              <div className={styles.leadershipHouse}>
                <h2 id="leadership-title">{leadership.title}</h2>
                <p>{leadership.summary}</p>
                <TeamDetailButton title={leadership.title} details={leadership.details} leadership />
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
                  {group.teams.map((team) => <TeamCard key={team.id} team={team} />)}
                </ul>
              </section>
            ))}
          </div>
          {hasDraftSummaries && <p className={styles.draftNote}>Team summaries are drafts for HOPE’s review.</p>}
        </TeamDetails>
      </main>
      <TeamFooter />
    </div>
  );
}

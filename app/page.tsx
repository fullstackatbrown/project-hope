import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ButtonLink from '@/components/ButtonLink';
import NewsletterSignup from '@/components/NewsletterSignup';
import Calendar from "@/components/Calendar";
import { teams } from './meet-our-team/team-content';
import { news } from './news/news-content';

import teamImage from '../public/hope-team.jpg'
import chevronIcon from '../public/icons/chevron.svg'

// Rebuild at most once an hour so new calendar events show up without a deploy
export const revalidate = 3600;

const mission =
  'We aim to serve the community in Providence and Rhode Island and address the structural issues surrounding homelessness and poverty. Through direct outreach, advocacy, service and education, we are committed to fighting towards a society in which no citizen experiences the hardships of hunger, homelessness, and poverty.';

// The text for each topic comes from the matching team in team-content.ts
const missionTopics = [
  { title: 'Outreach', teamId: 'outreach' },
  { title: 'Vital Documents Gathering', teamId: 'vdg' },
  { title: 'Advocacy', teamId: 'advocacy' },
];

export default function Home() {
  const missionWords = mission.split(' ');

  return (
    <>
      <Header currentPath="/" overlay />
      <main>
        <section className="home-hero">
          <div className="home-hero-crowd" />
          <div className="home-hero-yellow" />
          <div className="home-hero-blue" />
          <div className="home-hero-text">
            <h1>HOPE at Brown</h1>
            <p className="lead-text">Housing Opportunities for People Everywhere (HOPE) is a student-run organization at Brown University working to fight for housing justice in Providence and Rhode Island.</p>
            <ButtonLink href="/our-story" className="button button-filled">Learn More About Us</ButtonLink>
          </div>
          <div className="home-hero-image">
            <Image src={teamImage} alt="HOPE members standing together at the front of a classroom" fill sizes="(max-width: 75rem) 90vw, 65vw" priority />
          </div>
        </section>

        <section className="home-mission">
          <h2 className="section-heading highlight-heading" data-reveal="wipe">Our Mission</h2>
          <div>
            {/* One <span> per word, so that CSS can darken them in turn as the page scrolls */}
            <p className="lead-text home-mission-text" style={{ '--words': missionWords.length } as CSSProperties}>
              {missionWords.map((word, index) => (
                <span key={index} style={{ '--i': index } as CSSProperties}>{word} </span>
              ))}
            </p>
            <div className="home-topics" data-reveal="stagger">
              {missionTopics.map(({ title, teamId }) => (
                <details className="home-topic" key={teamId}>
                  <summary className="lead-text">
                    {title}
                    <Image src={chevronIcon} alt="" />
                  </summary>
                  <p className="body-text">{teams.find(({ id }) => id === teamId)?.description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="home-work">
          <h2 className="section-heading highlight-heading" data-reveal="wipe">Our Work</h2>
          <ul className="home-panels" data-reveal="stagger">
            {missionTopics.map(({ title, teamId }) => {
              const team = teams.find(({ id }) => id === teamId);

              return (
                <li className="home-panel" key={teamId}>
                  <div className="home-panel-photo">
                    {team?.photo && <Image src={team.photo} alt="" fill sizes="(max-width: 64rem) 90vw, 700px" />}
                  </div>
                  <span className="home-panel-icon" aria-hidden="true" />
                  <h3>
                    <Link href={`/meet-our-team/leadership#${teamId}`}>{title}</Link>
                  </h3>
                  <div className="home-panel-text">
                    <p className="body-text">{team?.description}</p>
                    <span className="arrow-link" aria-hidden="true">Learn more</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="home-news" id="news">
          <h2 className="section-heading highlight-heading" data-reveal="wipe">News &amp; Updates</h2>
          <div className="home-news-row">
            <ul className="home-news-cards" data-reveal="stagger">
              {news.slice(0, 3).map((item) => (
                <li className="home-news-card" key={item.slug}>
                  <h3>{item.title}</h3>
                  <time>{item.date}</time>
                  <p className="body-text">{item.summary}</p>
                  <Link href={`/news/${item.slug}`} aria-label={`Read more: ${item.title}`}>Read More</Link>
                </li>
              ))}
            </ul>
            <NewsletterSignup />
          </div>
        </section>

        <section className="home-support">
          <h2 className="section-heading highlight-heading" data-reveal="wipe">Need Support?</h2>
          <div data-reveal="rise">
            <p className="lead-text">Visit our resources page to find services and organizations available here in Rhode Island.</p>
            <ButtonLink href="/resources" className="button button-filled">Find Resources Here</ButtonLink>
          </div>
        </section>

        <section className="home-calendar" id="events">
          <h2 className="section-heading highlight-heading" data-reveal="wipe">Events Calendar</h2>
          <Calendar />
        </section>
      </main>
      <Footer />
    </>
  );
}

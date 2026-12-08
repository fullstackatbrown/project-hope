import Image from 'next/image';
import Link from 'next/link';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ButtonLink from '@/components/ButtonLink';
import NewsletterSignup from '@/components/NewsletterSignup';
import Calendar from "@/components/Calendar";
import { getHomeContent, getNews, getTeamContent } from '@/sanity/content';
import { formatDate } from './format-date';

import chevronIcon from '../public/icons/chevron.svg'

// Rebuild regularly so new calendar events show up without a deploy. Pages that load
// content from Sanity already do this more often, so this is for when it isn't set up.
export const revalidate = 3600;

export default async function Home() {
  const [home, news, { teamGroups }] = await Promise.all([getHomeContent(), getNews(), getTeamContent()]);
  const missionTopics = teamGroups.flatMap(({ teams }) => teams).filter(({ homeTopic }) => homeTopic);

  return (
    <>
      <Header currentPath="/" overlay />
      <main>
        <section className="home-hero">
          <div className="home-hero-crowd" />
          <div className="home-hero-yellow" />
          <div className="home-hero-blue" />
          <div className="home-hero-text">
            <h1>{home.heroTitle}</h1>
            <p className="lead-text">{home.heroText}</p>
            <ButtonLink href="/our-story" className="button button-filled">Learn More About Us</ButtonLink>
          </div>
          <div className="home-hero-image">
            {home.heroPhoto && (
              <Image src={home.heroPhoto} alt={home.heroPhotoAlt ?? ''} fill sizes="(max-width: 75rem) 90vw, 65vw" priority />
            )}
          </div>
        </section>

        <section className="home-mission">
          <h2 className="section-heading highlight-heading">Our Mission</h2>
          <div>
            <p className="lead-text">{home.mission}</p>
            <div className="home-topics">
              {missionTopics.map(({ id, homeTopic, description }) => (
                <details className="home-topic" key={id}>
                  <summary className="lead-text">
                    {homeTopic}
                    <Image src={chevronIcon} alt="" />
                  </summary>
                  <p className="body-text">{description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="home-news" id="news">
          <h2 className="section-heading highlight-heading">News &amp; Updates</h2>
          <div className="home-news-row">
            <ul className="home-news-cards">
              {news.length === 0 && <li className="body-text">No news yet. Check back soon!</li>}
              {news.slice(0, 3).map((item) => (
                <li className="home-news-card" key={item.slug}>
                  <h3>{item.title}</h3>
                  {item.date && <time dateTime={item.date}>{formatDate(item.date)}</time>}
                  <p className="body-text">{item.summary}</p>
                  <Link href={`/news/${item.slug}`} aria-label={`Read more: ${item.title}`}>Read More</Link>
                </li>
              ))}
            </ul>
            <NewsletterSignup />
          </div>
        </section>

        <section className="home-support">
          <h2 className="section-heading highlight-heading">Need Support?</h2>
          <div>
            <p className="lead-text">{home.supportText}</p>
            <ButtonLink href="/resources" className="button button-filled">Find Resources Here</ButtonLink>
          </div>
        </section>

        <section className="home-calendar" id="events">
          <h2 className="section-heading highlight-heading">Events Calendar</h2>
          <Calendar />
        </section>
      </main>
      <Footer />
    </>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterSignup from '@/components/NewsletterSignup';
import Calendar from "@/components/Calendar";

import teamImage from '../public/team-image-1.png'


export default function Home() {
  return (
    <div className="page-home">
      <Header />
      <div className="home-top-gradient-1"></div>
      <div className="home-top-gradient-2"></div>
      <div className="home-bg-container"></div>
      <div className="home-bg-filter"></div>
      <div className="home-section home-section-top">
        <div className="home-section-top-text">
          <h1>HOPE at Brown</h1>
          <p>Housing Opportunities for People Everywhere (HOPE) is a student-run organization at Brown University working to fight for housing justice in Providence and Rhode Island.</p>
          <Link href="/about" className="learn-more-btn">
            Learn More About Us
          </Link>
        </div>
        <div className="home-team-image">
          <Image
            src={teamImage}
            alt="HOPE Team"
            priority
          />
          <div className="home-team-image-filter"></div>
        </div>
      </div>
      <div className="home-section home-section-mission">
        <div className="home-mission">
          <div className="home-mission-col">
            <h2 className="home-section-heading">Our Mission</h2>
          </div>
          <div className="home-mission-body">
            <p>
              We aim to serve the community in Providence and Rhode Island and
              address the structural issues surrounding homelessness and poverty.
              Through direct outreach, advocacy, service and education, we are
              committed to fighting towards a society in which no citizen experiences
              the hardships of hunger, homelessness, and poverty.
            </p>
            <ul className="home-mission-topics">
              <li>Example topic 1</li>
              <li>Example topic 2</li>
              <li>Example topic 3</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="home-section home-section-news">
        <h2 className="home-section-news-heading home-section-heading">News &amp; Updates</h2>
        <div className="home-section-news-row">
          <div className="home-section-news-panel">
            <div className="home-section-news-col">
              <p className="home-section-news-eyebrow">Advocacy / Update</p>
              <h3 className="home-section-news-title">Text</h3>
              <p className="home-section-news-body">
                Texts about advocay events Texts about advocay eventsTexts about
                advocay eventsTexts about advocay events Texts about advocay events
                Texts about advocay eventsTexts about advocay events Texts about
                advocay events
              </p>
            </div>
            <div className="home-section-news-col">
              <p className="home-section-news-eyebrow">Club / Resource</p>
              <h3 className="home-section-news-title">Text</h3>
              <p className="home-section-news-body">
                Texts about advocay events Texts about advocay eventsTexts about
                advocay eventsTexts about advocay events Texts about advocay events
                Texts about advocay eventsTexts about advocay events Texts about
                advocay events
              </p>
            </div>
            <div className="home-section-news-col">
              <p className="home-section-news-eyebrow">Volunteering / Update</p>
              <h3 className="home-section-news-title">Texts</h3>
              <p className="home-section-news-body">
                Texts about advocay events Texts about advocay eventsTexts about
                advocay eventsTexts about advocay events Texts about advocay events
                Texts about advocay eventsTexts about advocay events Texts about
                advocay events
              </p>
            </div>
          </div>
          <NewsletterSignup />
        </div>
      </div>
      <div className="home-section home-section-calendar">
        <h2 className="home-section-calendar-heading home-section-heading">Events Calendar</h2>
        <Calendar/>
      </div>
      <Footer/>
    </div>
  );
}
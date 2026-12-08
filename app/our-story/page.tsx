import type { Metadata } from 'next';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ButtonLink from '@/components/ButtonLink';
import VideoCarousel from './VideoCarousel';
import { heraldArticles, heraldIntro, housingStats, videoIntro } from './story-content';
import styles from './story.module.css';
import bakeSaleImage from '../../public/story-bake-sale.png'
import foxPointImage from '../../public/story-fox-point.png'
import gatheringImage from '../../public/story-gathering.jpg'
import marchImage from '../../public/story-march.png'
import rallyImage from '../../public/story-rally.png'

export const metadata: Metadata = {
  title: 'Our Story | HOPE at Brown',
  description: 'How HOPE at Brown began, the principles behind our work, and our coverage in the Brown Daily Herald.',
};

export default function OurStoryPage() {
  return (
    <>
      <Header currentPath="/our-story" overlay />
      <main>
        <div className={styles.hero}>
          <div className={styles.heroCrowd} />
          <div className={styles.heroYellow} />
          <div className={styles.heroBlue} />
          <h1 className="page-title">Our Story</h1>

          <section className={`${styles.card} ${styles.action}`}>
            <div className={styles.cardText}>
              <h2 className="section-heading">HOPE in Action</h2>
              <p className="body-text">
                <strong>Housing Opportunities for People Everywhere</strong> is a student group fighting
                for <strong>housing justice</strong> through <strong>direct service, education, and
                advocacy.</strong> By <strong>housing justice,</strong> we mean upholding housing as
                a <strong>human right</strong> for all people, centering those who have been structurally
                denied this right.
              </p>
              <p className="body-text">
                <strong>HOPE</strong> was started in 2004, and became an official student group in 2007
                after student activists worked with RIHAP (Rhode Island Homeless Advocacy Project) to
                protest a shelter closing by staging a 10-day occupation.
              </p>
              <p className="body-text">
                HOPE has historically acted as the largest outreach force in Rhode Island, assisting and
                supporting various housing-focused advocacy campaigns like no fare, SOI, and HBOR.
              </p>
            </div>
            <div className={styles.photos}>
              <Image src={rallyImage} alt="A crowd at a rally, with a sign reading “Immigrants are welcome here”" sizes="235px" />
              <Image src={bakeSaleImage} alt="Two students running a housing justice bake sale on a campus green" sizes="235px" />
            </div>
          </section>

          <div className={styles.principlesRow}>
            <figure data-reveal="rise">
              <Image src={foxPointImage} alt="Historic aerial view of a waterfront neighborhood in Providence" sizes="(max-width: 68rem) 90vw, 457px" />
              <figcaption className="body-text">
                Since 1976, the average price for a single family home on Fox Point rose from $18,000 to
                $174,000, while the average cost of a multi-family home jumped from $19,000 to $162,000
              </figcaption>
            </figure>
            <section className={styles.card} data-reveal="rise">
              <div className={styles.cardText}>
                <h2 className="section-heading">Our Principles</h2>
                <ul className="body-text">
                  <li><strong>Housing is a human right</strong></li>
                  <li>Housing Justice is racial justice, and we can use housing as a lens to address greater injustices in all their forms</li>
                  <li>We recognize people with lived experience of housing insecurity and homelessness as experts. We stand accountable to them in our work.</li>
                  <li>As Brown students, we are working towards understanding how Brown has affected the greater Providence area and believe it is integral to our work to hold the university accountable.</li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        <section className={styles.stats}>
          <h2 className="section-heading highlight-heading" data-reveal="wipe">Housing in Rhode Island</h2>
          <p className="lead-text">We have more people in need of housing than affordable housing units in the state.</p>
          <ul data-reveal="stagger">
            {housingStats.map(({ figure, text }) => (
              <li key={figure}>
                <strong>{figure}</strong>
                <p className="body-text">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.herald}>
          <div className={styles.heraldPhotos}>
            <Image src={marchImage} data-reveal="roof" alt="Students marching behind a large painted protest banner" sizes="(max-width: 68rem) 90vw, 502px" />
            <Image src={gatheringImage} data-reveal="roof" alt="HOPE members sharing food around a picnic table" sizes="(max-width: 68rem) 90vw, 502px" />
          </div>
          <div>
            <h2 className="section-heading highlight-heading" data-reveal="wipe">HOPE in Brown Daily Herald</h2>
            <p className={`lead-text ${styles.heraldIntro}`}>{heraldIntro}</p>
            <ol className={styles.articles}>
              {heraldArticles.map((article, index) => (
                <li key={index}>
                  <h3 className="lead-text">{article.title}</h3>
                  <time>{article.date}</time>
                  <p className="body-text">{article.overview}</p>
                  <ButtonLink href={article.url} className={styles.articleLink}>Link to the Article</ButtonLink>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <div className={styles.videoBackground}>
        <section className={styles.videoSection}>
          <h2 className="section-heading">Rhode Island Homeless People <br />Advocacy Project</h2>
          <p className="lead-text">{videoIntro}</p>
          <VideoCarousel />
        </section>
        <Footer />
      </div>
    </>
  );
}

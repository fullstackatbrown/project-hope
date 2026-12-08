import type { Metadata } from 'next';
import Image from 'next/image';
import { PortableText } from 'next-sanity';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ButtonLink from '@/components/ButtonLink';
import VideoCarousel from './VideoCarousel';
import { getStoryContent } from '@/sanity/content';
import type { StoryPhoto } from './story-content';
import styles from './story.module.css';

export const metadata: Metadata = {
  title: 'Our Story | HOPE at Brown',
  description: 'How HOPE at Brown began, the principles behind our work, and our coverage in the Brown Daily Herald.',
};

// reveal is the entrance animation, for photos further down the page
function Photo({ photo, sizes, reveal }: { photo?: StoryPhoto; sizes: string; reveal?: string }) {
  return photo && <Image src={photo.image} alt={photo.alt} sizes={sizes} data-reveal={reveal} />;
}

export default async function OurStoryPage() {
  const story = await getStoryContent();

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
              <PortableText
                value={story.action}
                components={{ block: ({ children }) => <p className="body-text">{children}</p> }}
              />
            </div>
            <div className={styles.photos}>
              <Photo photo={story.actionPhoto1} sizes="235px" />
              <Photo photo={story.actionPhoto2} sizes="235px" />
            </div>
          </section>

          <div className={styles.principlesRow}>
            <figure data-reveal="rise">
              <Photo photo={story.principlesPhoto} sizes="(max-width: 68rem) 90vw, 457px" />
              {story.principlesCaption && <figcaption className="body-text">{story.principlesCaption}</figcaption>}
            </figure>
            <section className={styles.card} data-reveal="rise">
              <div className={styles.cardText}>
                <h2 className="section-heading">Our Principles</h2>
                <ul className="body-text">
                  <PortableText
                    value={story.principles}
                    components={{ block: ({ children }) => <li>{children}</li> }}
                  />
                </ul>
              </div>
            </section>
          </div>
        </div>

        <section className={styles.stats}>
          <h2 className="section-heading highlight-heading" data-reveal="wipe">Housing in Rhode Island</h2>
          <p className="lead-text">{story.statsIntro}</p>
          <ul data-reveal="stagger">
            {story.stats.map(({ figure, text }, index) => (
              <li key={index}>
                <strong>{figure}</strong>
                <p className="body-text">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.herald}>
          <div className={styles.heraldPhotos}>
            <Photo photo={story.heraldPhoto1} sizes="(max-width: 68rem) 90vw, 502px" reveal="roof" />
            <Photo photo={story.heraldPhoto2} sizes="(max-width: 68rem) 90vw, 502px" reveal="roof" />
          </div>
          <div>
            <h2 className="section-heading highlight-heading" data-reveal="wipe">HOPE in Brown Daily Herald</h2>
            <p className={`lead-text ${styles.heraldIntro}`}>{story.heraldIntro}</p>
            <ol className={styles.articles}>
              {story.articles.map((article, index) => (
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
          <p className="lead-text">{story.videoIntro}</p>
          {story.videos.length > 0 && <VideoCarousel videos={story.videos} />}
        </section>
        <Footer />
      </div>
    </>
  );
}

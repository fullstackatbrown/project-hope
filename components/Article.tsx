import Image, { type StaticImageData } from 'next/image';

import Header from './Header';
import Footer from './Footer';
import styles from './Article.module.css';

type ArticleProps = {
  category: string;
  title: string;
  date?: string;
  body: readonly string[];
  photo?: StaticImageData;
  photoAlt?: string;
};

// Full-page layout shared by news posts and resources hosted on this site
export default function Article({ category, title, date, body, photo, photoAlt = '' }: ArticleProps) {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <article>
          <header className={styles.heading}>
            <p>{category}</p>
            <h1 className="page-title">{title}</h1>
            {date && <time>{date}</time>}
          </header>
          {photo && (
            <Image
              src={photo}
              alt={photoAlt}
              className={styles.photo}
              sizes="(max-width: 64rem) 100vw, 814px"
              data-reveal="roof"
            />
          )}
          <div className={styles.body}>
            {body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

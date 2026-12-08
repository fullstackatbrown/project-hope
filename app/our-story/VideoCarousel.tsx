'use client';

import Image from 'next/image';
import { useState } from 'react';

import type { StoryVideo } from './story-content';
import styles from './story.module.css';
import arrowIcon from '../../public/icons/arrow-left-circle.svg'

export default function VideoCarousel({ videos }: { videos: readonly StoryVideo[] }) {
  const [index, setIndex] = useState(0);
  const video = videos[index];

  function move(step: number) {
    setIndex((index + step + videos.length) % videos.length);
  }

  return (
    <div className={styles.carousel} role="group" aria-label="Project videos">
      <button type="button" className={styles.previous} aria-label="Previous video" onClick={() => move(-1)}>
        <Image src={arrowIcon} alt="" />
      </button>
      <div className={styles.video}>
        {video.youtubeId && (
          <iframe
            key={video.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      <button type="button" className={styles.next} aria-label="Next video" onClick={() => move(1)}>
        <Image src={arrowIcon} alt="" />
      </button>
      <div className={styles.videoInfo} aria-live="polite">
        <h3 className="lead-text">{video.title}</h3>
        <time>{video.date}</time>
        <p className="body-text">{video.description}</p>
      </div>
    </div>
  );
}

'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Plays the entrance of each [data-reveal] element once, when it scrolls into view.
// The styles are under “Motion” in globals.css.
//
// Elements are visible by default. Only the ones still below the screen get hidden,
// so nothing flashes on load and nothing stays hidden if JavaScript doesn't run.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Also show anything that was jumped past, for example by an anchor link
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          (target as HTMLElement).dataset.revealState = 'shown';
          observer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );

    for (const element of targets) {
      element.dataset.revealState = 'waiting';
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of targets) delete element.dataset.revealState;
    };
  }, [pathname]);

  return null;
}

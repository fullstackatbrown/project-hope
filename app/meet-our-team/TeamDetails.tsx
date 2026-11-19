'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import type { TeamEntry } from './team-content';
import styles from './team.module.css';

type DetailEntry = {
  title: string;
  details: NonNullable<TeamEntry['details']>;
};

const DetailContext = createContext<
  ((entry: DetailEntry, trigger: HTMLButtonElement) => void) | null
>(null);

export function TeamDetails({ children }: { children: ReactNode }) {
  const [entry, setEntry] = useState<DetailEntry | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const panel = dialog.current;
    if (entry && panel && !panel.open) {
      panel.showModal();
      title.current?.focus();
      panel.scrollTop = 0;
    }
  }, [entry]);

  function openDetails(nextEntry: DetailEntry, button: HTMLButtonElement) {
    trigger.current = button;
    setEntry(nextEntry);
  }

  function closeDetails() {
    dialog.current?.close();
    setEntry(null);
    trigger.current?.focus();
    trigger.current = null;
  }

  return (
    <DetailContext.Provider value={openDetails}>
      {children}
      <dialog
        ref={dialog}
        id="team-details"
        className={styles.dialog}
        aria-labelledby="team-details-title"
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
      >
        {entry && (
          <>
            <h2 ref={title} id="team-details-title" tabIndex={-1}>{entry.title}</h2>
            {entry.details.draft && <p className={styles.draftLabel}>Draft details</p>}
            {entry.details.paragraphs?.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {!!entry.details.people?.length && (
              <ul className={styles.people}>
                {entry.details.people.map(({ name, role, bio }) => (
                  <li key={`${name}-${role}`}>
                    <strong>{name}</strong>
                    <p>{role}</p>
                    {bio && <p>{bio}</p>}
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className={styles.closeButton} onClick={closeDetails}>
              Close
            </button>
          </>
        )}
      </dialog>
    </DetailContext.Provider>
  );
}

export function TeamDetailButton({
  title,
  details,
  leadership = false,
}: Pick<TeamEntry, 'title' | 'details'> & { leadership?: boolean }) {
  const openDetails = useContext(DetailContext);

  if (!details?.paragraphs?.length && !details?.people?.length) return null;

  return (
    <button
      type="button"
      className={leadership ? styles.leadershipButton : styles.teamButton}
      aria-label={`Learn more about ${title}`}
      aria-haspopup="dialog"
      aria-controls="team-details"
      onClick={(event) => openDetails?.({ title, details }, event.currentTarget)}
    >
      {leadership && 'Learn More'}
      <span className={styles.plus} aria-hidden="true" />
    </button>
  );
}

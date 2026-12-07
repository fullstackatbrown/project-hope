'use client';

import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';

import { resourceCategories, resources, type Resource } from './resources-content';
import styles from './resources.module.css';
import filterIcon from '../../public/icons/filter.svg'
import searchIcon from '../../public/icons/search.svg'
import sortIcon from '../../public/icons/sort.svg'

const pageSize = 12;
const filterOptions = ['All', ...resourceCategories] as const;
const sortOptions = ['Newest', 'Oldest'] as const;

type FilterOption = (typeof filterOptions)[number];
type SortOption = (typeof sortOptions)[number];

type DropdownProps<Option extends string> = {
  label: string;
  icon: StaticImageData;
  options: readonly Option[];
  selected: Option | null;
  onSelect: (option: Option) => void;
  className?: string;
};

function Dropdown<Option extends string>({ label, icon, options, selected, onSelect, className = '' }: DropdownProps<Option>) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div
      className={`${styles.dropdown} ${className}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button ref={button} type="button" className="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
        <Image src={icon} alt="" />
      </button>
      {open && (
        <ul className={styles.menu}>
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                aria-pressed={option === selected}
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                  button.current?.focus();
                }}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// '2026-03-14' becomes '03/14/2026'
function formatDate(date: string) {
  const [year, month, day] = date.split('-');
  return `${month}/${day}/${year}`;
}

function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <li className={styles.card} data-category={resource.category}>
      <p className={styles.category}>{resource.audience ?? resource.category}</p>
      <div>
        <h2>
          {resource.url ? (
            <a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title}</a>
          ) : (
            <Link href={`/resources/${resource.slug}`}>{resource.title}</Link>
          )}
        </h2>
        {resource.releaseDate && <time dateTime={resource.releaseDate}>{formatDate(resource.releaseDate)}</time>}
      </div>
      <div>
        {resource.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </li>
  );
}

function sortResources(list: Resource[], order: SortOption | null) {
  if (!order) return list;
  const direction = order === 'Newest' ? -1 : 1;

  return list.toSorted((a, b) => {
    const [dateA, dateB] = [a, b].map(({ releaseDate }) => Date.parse(releaseDate ?? ''));
    // Resources without a real date stay at the end either way
    if (Number.isNaN(dateA) || Number.isNaN(dateB)) {
      return Number(Number.isNaN(dateA)) - Number(Number.isNaN(dateB));
    }
    return (dateA - dateB) * direction;
  });
}

export default function ResourceBrowser() {
  const [category, setCategory] = useState<FilterOption>('All');
  const [order, setOrder] = useState<SortOption | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const query = searchQuery.trim().toLowerCase();
  const results = sortResources(
    resources.filter((resource) => {
      const text = [resource.title, resource.category, resource.audience, ...resource.description];
      return (
        (category === 'All' || resource.category === category) &&
        text.join(' ').toLowerCase().includes(query)
      );
    }),
    order,
  );

  return (
    <>
      <div className={styles.controls}>
        <Dropdown
          label={category === 'All' ? 'Filter by' : category}
          icon={filterIcon}
          options={filterOptions}
          selected={category}
          className={styles.filter}
          onSelect={(option) => {
            setCategory(option);
            setVisibleCount(pageSize);
          }}
        />
        <Dropdown
          label={order ?? 'Sort by'}
          icon={sortIcon}
          options={sortOptions}
          selected={order}
          onSelect={setOrder}
        />
        <label className={styles.search}>
          <input
            type="search"
            aria-label="Search resources"
            placeholder="Search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setVisibleCount(pageSize);
            }}
          />
          <Image src={searchIcon} alt="" />
        </label>
      </div>
      <p className={`body-text ${styles.count}`} aria-live="polite">
        {results.length} {results.length === 1 ? 'Result' : 'Results'}
      </p>

      {results.length > 0 ? (
        <ul className={styles.grid}>
          {results.slice(0, visibleCount).map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </ul>
      ) : (
        <p className={`body-text ${styles.empty}`}>No resources match your search.</p>
      )}

      {visibleCount < results.length && (
        <button
          type="button"
          className={`button ${styles.loadMore}`}
          onClick={() => setVisibleCount((count) => count + pageSize)}
        >
          Load More
        </button>
      )}
    </>
  );
}

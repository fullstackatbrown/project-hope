import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonLinkProps = {
  href?: string;
  children: ReactNode;
  className?: string;
};

// A link that stays visible but inactive until its URL is filled in.
// External URLs open in a new tab.
export default function ButtonLink({ href, children, className = 'button' }: ButtonLinkProps) {
  if (!href) {
    return (
      <span role="link" aria-disabled="true" className={className} title="Coming soon">
        {children}
      </span>
    );
  }

  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return <Link href={href} className={className}>{children}</Link>;
}

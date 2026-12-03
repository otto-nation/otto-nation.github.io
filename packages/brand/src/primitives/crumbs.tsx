import Link from 'next/link';
import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import { leavesThisDeployment } from '../internal/href';

export type CrumbItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

const LINK =
  'inline-flex shrink-0 items-center h-[var(--ow-control-height)] px-[var(--ow-space-1)] rounded-[var(--ow-radius-md)] [font:var(--ow-font-label)] text-[var(--ow-ink-muted)] hover:bg-[var(--ow-hover)]';

// DESIGN.md `crumbs` / `crumbs-back` / `crumbs-ancestor` / `crumbs-here` /
// `crumbs-sep` — leading ‹ (same hop as back) then muted ancestors › current
// title. A segment with a destination is an ancestor; the last without one
// is here. Do not combine with back.
export function Crumbs({
  items,
  className,
}: {
  items: CrumbItem[];
  className?: string;
}) {
  const parent = [...items].reverse().find((item) => item.href || item.onClick);
  return (
    <nav
      aria-label="Breadcrumb"
      className={twMerge(
        'flex min-w-0 items-center gap-[var(--ow-space-1)]',
        className,
      )}
    >
      {parent ? (
        <CrumbLink href={parent.href} onClick={parent.onClick} aria-label="Back">
          ‹
        </CrumbLink>
      ) : null}
      {items.map((item, i) => (
        <CrumbSegment key={`${item.label}-${i}`} item={item} first={i === 0} />
      ))}
    </nav>
  );
}

function CrumbSegment({ item, first }: { item: CrumbItem; first: boolean }) {
  const hop = Boolean(item.href || item.onClick);
  return (
    <>
      {first ? null : (
        <span
          aria-hidden
          className="shrink-0 [font:var(--ow-font-meta)] text-[var(--ow-ink-muted)]"
        >
          ›
        </span>
      )}
      {hop ? (
        <CrumbLink href={item.href} onClick={item.onClick}>
          {item.label}
        </CrumbLink>
      ) : (
        <span
          aria-current="page"
          className="min-w-0 truncate [font:var(--ow-font-title)] text-[var(--ow-ink)]"
        >
          {item.label}
        </span>
      )}
    </>
  );
}

function CrumbLink({
  href,
  onClick,
  className,
  children,
  ...aria
}: {
  href?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}) {
  const cls = twMerge(LINK, className);
  if (href) {
    return leavesThisDeployment(href) ? (
      <a href={href} onClick={onClick} className={cls} {...aria}>
        {children}
      </a>
    ) : (
      <Link href={href} onClick={onClick} className={cls} {...aria}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} {...aria}>
      {children}
    </button>
  );
}

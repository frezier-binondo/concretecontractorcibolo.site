import React from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

interface RichTextProps {
  text: string;
  dark?: boolean;
  className?: string;
}

const LINK_REGEX = /\[([^\]]+)\]\(([^)]+)\)/g;

export function RichText({ text, dark = false, className = '' }: RichTextProps) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const linkClass = dark ? 'body-link-dark' : 'body-link';

  while ((match = LINK_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const label = match[1];
    const href = match[2];
    const isExternal = href.startsWith('http://') || href.startsWith('https://');

    if (isExternal) {
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
          <ExternalLink
            className="ml-1 inline-block h-3.5 w-3.5 align-text-top opacity-85"
            aria-hidden="true"
          />
        </a>
      );
    } else {
      parts.push(
        <Link key={`${href}-${match.index}`} href={href} className={linkClass}>
          {label}
        </Link>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <p className={className}>{parts}</p>;
}

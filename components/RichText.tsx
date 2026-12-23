import Link from 'next/link';
import { Fragment } from 'react';

const TOKEN_RE = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders plain text with two lightweight inline constructs:
 * [label](/path) or [label](https://...) links, and **bold** spans.
 */
export default function RichText({ text, className }: RichTextProps) {
  const parts = text.split(TOKEN_RE).filter((part) => part !== '');

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          if (href.startsWith('/')) {
            return (
              <Link
                key={index}
                href={href}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {label}
              </Link>
            );
          }
          return (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              {label}
            </a>
          );
        }
        const bold = /^\*\*([^*]+)\*\*$/.exec(part);
        if (bold) {
          return (
            <strong key={index} className="font-semibold text-gray-900">
              {bold[1]}
            </strong>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </span>
  );
}

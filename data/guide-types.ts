export interface GuideFaq {
  q: string;
  a: string;
}

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; title: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
  | { type: 'tools'; title: string; toolIds: string[] }
  | { type: 'cta'; title: string; text: string; href: string; label: string };

export type GuideTopic =
  | 'Buying guides'
  | 'Pricing'
  | 'Use cases'
  | 'Editorial';

export interface Guide {
  slug: string;
  /** On-page H1 and card title */
  title: string;
  /** Absolute <title> (keep under ~60 characters) */
  metaTitle: string;
  /** Meta description (keep under ~155 characters) */
  description: string;
  /** Short summary shown on cards and hub page */
  excerpt: string;
  topic: GuideTopic;
  datePublished: string;
  dateModified: string;
  toolIds: string[];
  categoryIds: string[];
  /** Lead paragraph. Supports [label](/path) links and **bold**. */
  intro: string;
  keyTakeaways: string[];
  blocks: GuideBlock[];
  faqs: GuideFaq[];
}

/** Plain text of a block, used for word counts and reading time. */
export function blockPlainText(block: GuideBlock): string {
  switch (block.type) {
    case 'p':
    case 'h2':
    case 'h3':
      return block.text;
    case 'ul':
    case 'ol':
      return block.items.join(' ');
    case 'tip':
      return `${block.title} ${block.text}`;
    case 'table':
      return [block.headers.join(' '), ...block.rows.map((r) => r.join(' '))].join(' ');
    case 'tools':
      return block.title;
    case 'cta':
      return `${block.title} ${block.text} ${block.label}`;
    default:
      return '';
  }
}

function stripMarkup(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1');
}

export function guideWordCount(guide: Guide): number {
  const parts: string[] = [guide.intro, ...guide.keyTakeaways];
  guide.blocks.forEach((b) => parts.push(blockPlainText(b)));
  guide.faqs.forEach((f) => parts.push(f.q, f.a));
  const text = stripMarkup(parts.join(' '));
  return text.split(/\s+/).filter(Boolean).length;
}

export function guideReadingTime(guide: Guide): number {
  return Math.max(1, Math.round(guideWordCount(guide) / 200));
}

import type { BlogCardPost, BlogPost, TocItem } from './types';
import { blogConfig } from './config';

/* ============================================================
   ДАТЫ
   ============================================================ */

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

/** '27.09.2026' | '2026-09-27' → Date */
export function parseDate(value?: string): Date | null {
  if (!value) return null;
  const dotted = /^(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})$/.exec(value.trim());
  if (dotted) return new Date(Number(dotted[3]), Number(dotted[2]) - 1, Number(dotted[1]));
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** '27.09.2026' → '27 сентября 2026' */
export function formatDate(value?: string): string {
  const date = parseDate(value);
  if (!date) return value ?? '';
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

/** '2026-09-27' для <time datetime="…"> */
export function toISODate(value?: string): string {
  const date = parseDate(value);
  if (!date) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/* ============================================================
   ТЕКСТ
   ============================================================ */

export function stripHtml(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** «N мин чтения» от объёма текста */
export function readingTime(html: string): number {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / blogConfig.readingSpeed));
}

const TRANSLIT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .split('')
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/* ============================================================
   ОГЛАВЛЕНИЕ
   ============================================================ */

export interface TocResult {
  html: string;
  toc: TocItem[];
}

/**
 * Достаёт h2/h3 из HTML статьи, проставляет им id и возвращает готовое оглавление.
 * Работает на этапе сборки — никакого клиентского JS для навигации не нужно.
 *
 * Заголовку можно задать свой id заранее: <h2 id="my-anchor">…</h2>
 * либо через post.tocIds: { 'Заголовок H2': 'my-anchor' }
 */
export function buildToc(
  html: string,
  overrideIds: Record<string, string> = {},
): TocResult {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  let counter = 0;

  const content = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (match, rawLevel, attrs, inner) => {
      const level = Number(rawLevel) as 2 | 3;
      const plain = stripHtml(inner);
      if (!plain) return match;

      counter += 1;

      /* необязательная короткая подпись для содержания: <h2 data-toc="Коротко"> */
      const labelMatch = /\sdata-toc\s*=\s*["']([^"']*)["']/i.exec(attrs);
      const label = labelMatch?.[1]?.trim() || plain;

      const existing = /\sid\s*=\s*["']([^"']+)["']/i.exec(attrs);
      let id = existing?.[1] ?? overrideIds[plain] ?? (slugify(plain) || `section-${counter}`);

      const seen = used.get(id) ?? 0;
      used.set(id, seen + 1);
      if (seen > 0) id = `${id}-${seen + 1}`;

      if (!toc.some((item) => item.id === id)) {
        toc.push({ id, text: label, level });
      }

      const attrsWithId = existing ? attrs : `${attrs} id="${id}"`;
      return `<h${rawLevel}${attrsWithId}>${inner}</h${rawLevel}>`;
    },
  );

  return { html: content, toc };
}

/* ============================================================
   КАРТОЧКИ И СВЯЗАННЫЕ СТАТЬИ
   ============================================================ */

export function toCardPost(post: BlogPost): BlogCardPost {
  return {
    title: post.cardTitle,
    excerpt: post.excerpt,
    image: post.image,
    date: formatDate(post.date),
    category: post.category,
    href: `/blog/${post.slug}/`,
    readingTime: post.readingTime ?? readingTime(post.content),
  };
}

function byDateDesc(a: BlogPost, b: BlogPost): number {
  const da = parseDate(a.date)?.getTime() ?? 0;
  const db = parseDate(b.date)?.getTime() ?? 0;
  return db - da;
}

/** Сначала статьи той же категории, потом остальные — по дате */
function rankByCategory(list: BlogPost[], category: string): BlogPost[] {
  const same = list.filter((p) => p.category === category).sort(byDateDesc);
  const other = list.filter((p) => p.category !== category).sort(byDateDesc);
  return [...same, ...other];
}

export function getRelatedPosts(
  post: BlogPost,
  all: BlogPost[],
  limit: number = blogConfig.relatedCount,
): BlogPost[] {
  const rest = all.filter((p) => p.slug !== post.slug);
  const ranked = rankByCategory(rest, post.category);

  if (!post.related?.length) return ranked.slice(0, limit);

  const explicit = post.related
    .map((slug) => rest.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  const filler = ranked.filter((p) => !explicit.includes(p));
  return [...explicit, ...filler].slice(0, limit);
}

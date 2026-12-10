import type { BlogPost } from './types';
import { massagePosts } from './posts/massage';
import { carePosts } from './posts/care';
import { injectionPosts } from './posts/injection';
import { laserPosts } from './posts/laser';

export type {
  BlogPost,
  BlogCardPost,
  BlogCategoryId,
  BlogAuthor,
  TocItem,
} from './types';

export {
  blogCategories,
  blogFilterTabs,
  categoryMap,
  getCategoryLabel,
} from './categories';

export { blogConfig } from './config';
export { blogAuthors, getAuthor, getAuthorOrFallback } from './authors';

export {
  buildToc,
  formatDate,
  getRelatedPosts,
  parseDate,
  readingTime,
  slugify,
  stripHtml,
  toCardPost,
  toISODate,
} from './utils';

/**
 * Чтобы добавить статью — положите её в posts/<категория>.ts.
 * Новую категорию — создайте posts/<категория>.ts, добавьте импорт сюда
 * и запись в categories.ts.
 */
const byDateDesc = (a: BlogPost, b: BlogPost): number => {
  const toTime = (value: string) => {
    const [day, month, year] = value.split('.').map(Number);
    return new Date(year, month - 1, day).getTime();
  };
  return toTime(b.date) - toTime(a.date);
};

export const allPosts: BlogPost[] = [
  ...massagePosts,
  ...carePosts,
  ...injectionPosts,
  ...laserPosts,
].sort(byDateDesc);

export const posts = allPosts.filter((post) => post.isPublished !== false);

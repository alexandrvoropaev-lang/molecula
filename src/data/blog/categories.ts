import type { BlogCategoryId } from './types';

export interface BlogCategory {
  value: BlogCategoryId;
  label: string;
}

/** Единственный источник правды по категориям: и для табов, и для крошек, и для карточек. */
export const blogCategories: BlogCategory[] = [
  { value: 'care', label: 'Уход за кожей' },
  { value: 'injection', label: 'Инъекции' },
  { value: 'massage', label: 'Массаж' },
  { value: 'laser', label: 'Лазерные процедуры' },
];

export const categoryMap: Record<string, string> = Object.fromEntries(
  blogCategories.map((c) => [c.value, c.label]),
);

/** Табы на странице /blog/ — «Все статьи» + категории */
export const blogFilterTabs = [
  { value: 'all', label: 'Все статьи' },
  ...blogCategories,
];

export function getCategoryLabel(id?: string): string {
  if (!id) return 'Статья';
  return categoryMap[id] ?? 'Статья';
}

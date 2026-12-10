/**
 * Типы блога.
 * Всё, что касается данных (типы, категории, утилиты), живёт в src/data/blog/,
 * а не в одном большом blog.ts.
 */

export type BlogCategoryId = 'care' | 'injection' | 'massage' | 'laser';

export interface BlogPost {
  slug: string;
  cardTitle: string;       // Заголовок для карточки (короткий)
  h1Title: string;         // Главный заголовок страницы (H1)
  seoTitle: string;        // Заголовок для вкладки браузера (SEO)
  breadcrumbTitle: string; // Короткое название для хлебных крошек
  description: string;     // Мета-описание для поисковиков
  excerpt: string;         // Текст под заголовком в карточке
  image: string;
  date: string;            // 'ДД.ММ.ГГГГ' — форматирование делает utils.ts
  category: BlogCategoryId;
  content: string;


  /** id врача из doctors.ts — тот, кто проверил материал (блок «Материал проверен экспертом») */
  reviewerId?: string;
  /** 'ДД.ММ.ГГГГ' — дата проверки; если не задана, берётся date */
  reviewDate?: string;
  /** 'ДД.ММ.ГГГГ' — дата обновления */
  updatedAt?: string;

  /** ручное значение «N мин чтения»; если не задано — считается автоматически */
  readingTime?: number;
  /** слаги связанных статей; если не заданы — подбираются по категории */
  related?: string[];
  /** ручные id заголовков для оглавления: { 'Заголовок H2': 'my-anchor' } */
  tocIds?: Record<string, string>;

  isPublished?: boolean;
}

/** Готовый к рендеру объект карточки (то, что принимает BlogCard / BlogGrid) */
export interface BlogCardPost {
  title: string;
  excerpt: string;
  image: string;
  date: string;            // уже отформатированная строка
  category: string;
  href: string;
  linkText?: string;
  readingTime?: number;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogAuthor {
  id: string;
  name: string;
  position: string;
  photo: string;
  href?: string;
}

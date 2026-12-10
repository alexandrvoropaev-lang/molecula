import { allDoctors } from '../doctors';

export interface BlogAuthor {
  id: string;
  name: string;
  photo: string;
  position: string;
  href?: string;
  experience?: string;
  slug: string;
}

/**
 * В doctors.ts ФИО разложено наоборот: firstName — это фамилия,
 * lastName — имя и отчество. Собираем «Сумина Дарья Сергеевна».
 */
export const blogAuthors: BlogAuthor[] = (allDoctors as any[]).map((doctor) => ({
  id: doctor.id,
  name:
    `${doctor.firstName ?? ''} ${doctor.lastName ?? ''}`.trim() ||
    doctor.name ||
    '',
  photo: doctor.photoGrid || doctor.photo || '',
  position: doctor.role ?? doctor.position ?? '',
  href: doctor.href ?? (doctor.slug ? `/doctors/${doctor.slug}/` : undefined),
  experience: doctor.experience ?? '',
  slug: doctor.slug ?? doctor.id ?? '',
}));

/** Первый врач из doctors.ts — страховка, чтобы блок эксперта не пропадал */
export const getAuthorOrFallback = (id?: string | null): BlogAuthor =>
  blogAuthors.find((a) => a.id === id) ?? blogAuthors[0];

export function getAuthor(id?: string | null): BlogAuthor | null {
  if (!id) return null;
  const needle = String(id).trim().toLowerCase();

  const found = blogAuthors.find(
    (a) =>
      a.id.toLowerCase() === needle ||
      a.slug.toLowerCase() === needle ||
      a.name.toLowerCase() === needle,
  );

  if (found) return found;

  if (import.meta.env.DEV) {
    console.warn(
      `[blog] Врач с id "${id}" не найден — подставлен «${blogAuthors[0]?.name}». Проверьте reviewerId в статье.`,
    );
  }

  return getAuthorOrFallback(id);
}

export const getAuthorById = getAuthor;
/* Данные и хелперы для блока врача.
   Вынесено из .astro: фронтматтер компонента остаётся тривиальным,
   а типы и логика живут в обычном .ts, который Vite парсит штатно. */

import type { ImageMetadata } from 'astro';

import suminaPhoto from '../assets/images/doctors/sumina2.png';

export interface DoctorLike {
  id?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  description?: string;
  photo?: string | ImageMetadata;
  experience?: string;
  directions?: string | string[];
  education?: string | string[];
  courses?: string | string[];
}

export interface DoctorView {
  title: string;
  experience?: string;
  role?: string;
  description?: string;
  photo?: string | ImageMetadata;
  directions?: string | string[];
  education?: string | string[];
  courses?: string | string[];
}

export const DEFAULT_DOCTOR: DoctorView = {
  title: 'Главный врач и основатель клиники - Сумина Дарья Сергеевна',
  experience: '20+',
  role: 'Кандидат медицинских наук, врач косметолог, пластический хирург, дерматолог, трихолог.',
  // description:
  //   'Кандидат наук, врач-косметолог с многолетним опытом. Эксперт в области эстетической медицины, предлагает индивидуальный подход и современные методики для достижения наилучших результатов.',
  photo: suminaPhoto,
  directions: [
   `
      <p>Лечение заболеваний кожи, волос, ногтей; составление индивидуальных комплексных anti-age программ; инъекции Ботокс, Диспорт, Ксеомин, в том числе по технике «Живое лицо»; контурная пластика препаратами на основе гиалуроновой кислоты; биоревитализация; мезотерапия лица и тела; нитевой лифтинг Aptos; пилинги (поверхностный и срединный); процедуры ухода; комплексное лечение угревой болезни; объемное моделирование лица; биоармирование лица; армирование лица мезонитями; удаление доброкачественных образований.</p>
    `,
  ],
  education: [

`
      <p><strong>Диплом:</strong></p>
      <ul>
        <li>Курский государственный медицинский университет. Специальность «Лечебное дело», ВСА 0424163 от 21.06.2006;</li>
      </ul>
      <p><strong>Интернатура / ординатура:</strong></p>
      <ul>
        <li>Первичная специализация по дерматовенерологии, Курский государственный медицинский университет, 2006;</li>
        <li>Клиническая ординатура по дерматовенерологии, Курский государственный медицинский университет, 2006 - 2008;</li>
      </ul>
      <p><strong>Аспирантура:</strong></p>
      <ul>
        <li>Защита кандидатской диссертации, 2009</li>
      </ul>
      <p><strong>Повышение квалификации:</strong></p>
      <ul>
        <li>Профессиональная подготовка по специальности «Косметология» в ГБУЗ МО «МОНИКИ им. М. Ф. Владимирского», 2013;</li>
        <li>Повышение квалификации по мезотерапии, а также по применению нитевых имплантатов в косметологии и эстетической медицине в РУДН, 2013;</li>
        <li>Повышение квалификации «Трихология. Диагностика и лечение заболеваний волос» в Институте восточной медицины РУДН, 2015;</li>
        <li>Тематическое усовершенствование для врачей «Практические аспекты медицинской трихологии» в Медицинский институт усовершенствования врачей ФГБОУ ВО «ЧГУ им. И.Н. Ульянова», 2015;</li>
        <li>Профессиональная подготовка по специальности «Организация здравоохранения и общественное здоровье» в ГБОУ ВПО КГМУ Минздрава России, 2016;</li>
        <li>Дополнительная квалификация «Преподаватель высшей школы». Курский государственный университет, 2008.</li>
      </ul>
      <p><strong>Дипломы о профессиональной переподготовке:</strong></p>
      <ul>
        <li>Косметология ППК 010531 от 07.06.2013;</li>
        <li>Организация здравоохранения и общественное здоровье № 18000069400 от 04.06.2016.</li>
      </ul>
      <p><strong>Сертификаты:</strong></p>
      <ul>
        <li>Дерматовенерология № 3770616 от 31.08.2008;</li>
        <li>Косметология № 0143160094404 от 04.05.2018;</li>
        <li>Косметология № 0143160094404 от 04.05.2018;</li>
        <li>Организация здравоохранения и общественное здоровье № 0146040021403 от 04.12.2020.</li>
      </ul>
    `



  ],
  courses: [],
};

const DOCTOR_ASSETS = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/doctors/*.{png,jpg,jpeg,webp,avif}',
  { eager: true }
);

/** Строку из doctors.ts превращаем в ImageMetadata — только так Astro сожмёт файл. */
export function resolveImage(src?: string | ImageMetadata | null): ImageMetadata | null {
  if (!src) return null;
  if (typeof src !== 'string') return src;

  const file = src.split('/').pop();
  if (!file) return null;

  const hit = Object.entries(DOCTOR_ASSETS).find(([path]) => path.endsWith('/' + file));
  if (!hit) {
    console.warn(
      `[doctor] ${file} нет в src/assets/images/doctors — Astro не сможет его оптимизировать.`
    );
    return null;
  }
  return hit[1].default;
}

/** Массив → <ul>, готовый HTML как есть, голый текст → <p>. */
/** Массив → <ul>. Строка с тегами отдаётся как есть, без обёрток и без правок.
 *  Голый текст оборачивается в <p>. */
export function asHtml(value?: string | string[] | null): string {
  if (!value) return '';

  if (Array.isArray(value)) {
    const items = value.map((v) => String(v).trim()).filter(Boolean);
    return items.length ? `<ul>${items.map((v) => `<li>${v}</li>`).join('')}</ul>` : '';
  }

  const text = String(value).trim();
  if (!text) return '';

  // ловит <p>, <table>, <a href>, </div>, <!-- комментарий -->, <!DOCTYPE>
  const hasTag = /<[a-z!/]/i.test(text);
  return hasTag ? text : `<p>${text}</p>`;
}

/** Приоритет: пропсы компонента → запись врача → дефолт. Пустая строка = выключить блок. */
export function mergeDoctor(
  doctor?: DoctorLike | null,
  overrides: Partial<DoctorView> = {}
): DoctorView {
  const base: DoctorView = doctor
    ? {
        title: [doctor.firstName, doctor.lastName].filter(Boolean).join(' '),
        experience: doctor.experience,
        role: doctor.role,
        description: doctor.description,
        photo: doctor.photo,
        directions: doctor.directions,
        education: doctor.education,
        courses: doctor.courses,
      }
    : DEFAULT_DOCTOR;

  const out: DoctorView = { ...base };

  (Object.keys(overrides) as (keyof DoctorView)[]).forEach((key) => {
    const value = overrides[key];
    if (value !== undefined) out[key] = value as never;
  });

  out.title = out.title || DEFAULT_DOCTOR.title;
  return out;
}
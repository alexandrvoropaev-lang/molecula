export interface Vacancy {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const vacancies: Vacancy[] = [
  {
    title: 'Врач-косметолог, трихолог',
    description: 'В нашу клинику косметологии требуется врач-косметолог, трихолог.',
    image: '/images/vacance-2.jpg',
    alt: 'Ищем врача-косметолога в нашу команду',
  },
  {
    title: 'Администратор',
    description: 'В нашу клинику косметологии требуется администратор.',
    image: '/images/vacance-1.jpg',
    alt: 'Ищем администратора в нашу команду',
  },
];
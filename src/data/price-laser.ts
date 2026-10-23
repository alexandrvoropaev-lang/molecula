export interface PriceItem {
  method: 'laser' | 'photo';
  oldPrice?: string;
  price: string;
}

export interface PriceCard {
  title: string;
  desc?: string;
  prices: PriceItem[];
}

export interface CategoryData {
  [key: string]: PriceCard[];
}

export interface GenderData {
  [key: string]: CategoryData;
}

export const laserPrices: Record<string, GenderData> = {
  women: {
    complex: [
      { title: 'КОМПЛЕКС №1', desc: 'Голени + подмышки + классическое бикини', prices: [{ method: 'laser', oldPrice: '8 400', price: '6 700' }] },
      { title: 'КОМПЛЕКС №2', desc: 'Голени + подмышки + глубокое бикини', prices: [{ method: 'laser', oldPrice: '9 100', price: '7 200' }] },
      { title: 'КОМПЛЕКС №6', desc: 'Ноги полностью + глубокое бикини + подмышки', prices: [{ method: 'laser', oldPrice: '11 900', price: '9 500' }] },
      { title: 'КОМПЛЕКС №7', desc: 'Руки до локтя + голени + подмышки + глубокое бикини', prices: [{ method: 'laser', oldPrice: '11 700', price: '9 300' }] },
      { title: 'КОМПЛЕКС №8', desc: 'Руки до локтя + голени + подмышки + классическое бикини', prices: [{ method: 'laser', oldPrice: '11 000', price: '8 800' }] },
      { title: 'КОМПЛЕКС №9', desc: 'Руки до локтя + ноги полностью + подмышки + глубокое бикини', prices: [{ method: 'laser', oldPrice: '14 400', price: '11 500' }] },
      { title: 'КОМПЛЕКС №10', desc: 'Руки до локтя + ноги полностью + подмышки + классическое бикини', prices: [{ method: 'laser', oldPrice: '13 700', price: '11 000' }] },
    ],
    bikini: [
      { title: 'Классическое бикини (по линии белья)', prices: [{ method: 'laser', price: '3 000' }, { method: 'photo', price: '2 000' }] },
      { title: 'Глубокое бикини (с межъягодичной)', prices: [{ method: 'laser', price: '3 700' }, { method: 'photo', price: '3 000' }] },
      { title: 'Зона ягодиц', prices: [{ method: 'laser', price: '2 800' }, { method: 'photo', price: '2 000' }] },
      { title: 'Пояснично-крестцовая зона', prices: [{ method: 'laser', price: '2 000' }, { method: 'photo', price: '2 000' }] },
      { title: 'Межъягодичная складка', prices: [{ method: 'laser', price: '1 000' }, { method: 'photo', price: '1 000' }] },
    ],
    hands: [
      { title: 'Руки от кисти до локтя (пара)', prices: [{ method: 'laser', price: '2 500' }, { method: 'photo', price: '2 000' }] },
      { title: 'Руки выше локтя (пара)', prices: [{ method: 'laser', price: '2 500' }, { method: 'photo', price: '2 000' }] },
      { title: 'Руки полностью (пара)', prices: [{ method: 'laser', price: '3 900' }, { method: 'photo', price: '2 500' }] },
      { title: 'Зона пальцев рук (10 фаланг)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Кисти', prices: [{ method: 'laser', price: '2 500' }] },
    ],
    legs: [
      { title: 'Зона голеней (пара)', prices: [{ method: 'laser', price: '3 500' }, { method: 'photo', price: '1 700' }] },
      { title: 'Зона области бедер (пара)', prices: [{ method: 'laser', price: '4 000' }, { method: 'photo', price: '2 200' }] },
      { title: 'Ноги полностью (пара)', prices: [{ method: 'laser', price: '6 200' }, { method: 'photo', price: '3 000' }] },
      { title: 'Зона пальцев ног (10 фаланг)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Стопы', prices: [{ method: 'laser', price: '2 500' }] },
    ],
    face: [
      { title: 'Зона над верхней губой', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона подбородочной области', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области щек (пара)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Нос', prices: [{ method: 'laser', price: '1 000' }] },
      { title: 'Уши (пара)', prices: [{ method: 'laser', price: '1 500' }] },
      { title: 'Зона височной области (пара)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области лба', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области шеи (передняя поверхность)', prices: [{ method: 'laser', price: '1 600' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области шеи (задняя поверхность)', prices: [{ method: 'laser', price: '1 600' }, { method: 'photo', price: '1 000' }] },
      { title: 'Межбровная область', prices: [{ method: 'laser', price: '1 000' }, { method: 'photo', price: '500' }] },
    ],
    other: [
      { title: 'Зона подмышечных впадин (пара)', prices: [{ method: 'laser', price: '2 000' }, { method: 'photo', price: '2 000' }] },
      { title: 'Зона «белой линии» живота', prices: [{ method: 'laser', price: '1 000' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области живота полностью', prices: [{ method: 'laser', price: '3 000' }, { method: 'photo', price: '2 000' }] },
      { title: 'Зона «околососковой ареолы» (пара)', prices: [{ method: 'laser', price: '1 000' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области груди', prices: [{ method: 'laser', price: '4 000' }] },
      { title: 'Зона спины полностью', prices: [{ method: 'laser', price: '5 000' }] },
      { title: 'Зона спины, по 1/3', desc: '- от шеи до нижней части лопаток;\n- от нижней части лопаток по пояснично-крестцовой области;\n- пояснично-крестцовая область.', prices: [{ method: 'laser', price: 'по 3 000' }] },
    ],
  },
  men: {
    bikini: [
      { title: 'Классическое бикини (по линии белья)', prices: [{ method: 'laser', price: '3 500' }, { method: 'photo', price: '2 200' }] },
      { title: 'Глубокое бикини (с межъягодичной)', prices: [{ method: 'laser', price: '4 000' }, { method: 'photo', price: '3 500' }] },
      { title: 'Зона ягодиц', prices: [{ method: 'laser', price: '2 800' }, { method: 'photo', price: '2 500' }] },
      { title: 'Пояснично-крестцовая зона', prices: [{ method: 'laser', price: '2 500' }, { method: 'photo', price: '2 500' }] },
      { title: 'Межъягодичная складка', prices: [{ method: 'laser', price: '1 000' }, { method: 'photo', price: '1 000' }] },
    ],
    hands: [
      { title: 'Руки от кисти до локтя (пара)', prices: [{ method: 'laser', price: '2 700' }, { method: 'photo', price: '2 200' }] },
      { title: 'Руки выше локтя (пара)', prices: [{ method: 'laser', price: '2 700' }, { method: 'photo', price: '2 200' }] },
      { title: 'Руки полностью (пара)', prices: [{ method: 'laser', price: '4 200' }, { method: 'photo', price: '3 000' }] },
      { title: 'Зона пальцев рук (10 фаланг)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Кисти', prices: [{ method: 'laser', price: '2 500' }] },
    ],
    legs: [
      { title: 'Зона голеней (пара)', prices: [{ method: 'laser', price: '3 800' }, { method: 'photo', price: '1 700' }] },
      { title: 'Зона области бедер (пара)', prices: [{ method: 'laser', price: '4 500' }, { method: 'photo', price: '2 200' }] },
      { title: 'Ноги полностью (пара)', prices: [{ method: 'laser', price: '6 800' }, { method: 'photo', price: '3 500' }] },
      { title: 'Зона пальцев ног (10 фаланг)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Стопы', prices: [{ method: 'laser', price: '2 500' }] },
    ],
    face: [
      { title: 'Зона над верхней губой', prices: [{ method: 'laser', price: '1 800' }, { method: 'photo', price: '1 500' }] },
      { title: 'Зона подбородочной области', prices: [{ method: 'laser', price: '1 800' }, { method: 'photo', price: '1 500' }] },
      { title: 'Зона области щек (пара)', prices: [{ method: 'laser', price: '1 800' }, { method: 'photo', price: '1 400' }] },
      { title: 'Нос', prices: [{ method: 'laser', price: '1 000' }] },
      { title: 'Уши (пара)', prices: [{ method: 'laser', price: '1 500' }] },
      { title: 'Зона височной области (пара)', prices: [{ method: 'laser', price: '1 700' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области лба', prices: [{ method: 'laser', price: '1 700' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области шеи (передняя поверхность)', prices: [{ method: 'laser', price: '3 000' }, { method: 'photo', price: '1 200' }] },
      { title: 'Зона области шеи (задняя поверхность)', prices: [{ method: 'laser', price: '3 000' }, { method: 'photo', price: '1 500' }] },
      { title: 'Межбровная область', prices: [{ method: 'laser', price: '1 000' }, { method: 'photo', price: '500' }] },
    ],
    other: [
      { title: 'Зона подмышечных впадин (пара)', prices: [{ method: 'laser', price: '2 300' }, { method: 'photo', price: '2 300' }] },
      { title: 'Зона «белой линии» живота', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 200' }] },
      { title: 'Зона области живота полностью', prices: [{ method: 'laser', price: '3 500' }, { method: 'photo', price: '2 200' }] },
      { title: 'Зона «околососковой ареолы» (пара)', prices: [{ method: 'laser', price: '1 500' }, { method: 'photo', price: '1 000' }] },
      { title: 'Зона области груди', prices: [{ method: 'laser', price: '5 000' }, { method: 'photo', price: '2 500' }] },
      { title: 'Зона спины полностью', prices: [{ method: 'laser', price: '7 000' }, { method: 'photo', price: '5 000' }] },
      { title: 'Зона спины, по 1/3', desc: '- от шеи до нижней части лопаток;\n- от нижней части лопаток по пояснично-крестцовой области;\n- пояснично-крестцовая область.', prices: [{ method: 'laser', price: 'по 4 000' }, { method: 'photo', price: 'по 2 500' }] },
    ],
  }
};
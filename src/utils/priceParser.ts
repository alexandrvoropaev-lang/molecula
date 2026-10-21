import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';

export interface PriceItem {
  title: string;
  columns: string[];
  rows: string[][];
}

// Внутренняя функция: читает CSV и возвращает массив записей
function readCsv(): Record<string, string>[] {
  const filePath = path.join(process.cwd(), 'src/data/prices.csv');
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  return parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    bom: true,
    relax_column_count: true,
  });
}

// Внутренняя функция: группирует записи по категориям и собирает колонки
function buildPriceItems(records: Record<string, string>[]): PriceItem[] {
  const grouped = new Map<string, Record<string, string>[]>();
  for (const row of records) {
    const category = row['Категория'];
    if (!category) continue;
    if (!grouped.has(category)) grouped.set(category, []);
    grouped.get(category)!.push(row);
  }

  const items: PriceItem[] = [];

  for (const [category, rows] of grouped) {
    const hasCode = rows.some(r => r['Номенклатура']);
    const hasName = rows.some(r => r['Коммерческое']);
    const hasProcedure = rows.some(r => r['Процедура']);
    const hasEquipment = rows.some(r => r['Аппарат']);
    const hasTime = rows.some(r => r['Время']);

    const rowsWithGeneral = rows.filter(r => r['Цена_Общая']).length;
    const rowsWithGender = rows.filter(r => r['Цена_Жен'] || r['Цена_Муж']).length;
    const useGender = rowsWithGender > rowsWithGeneral;

    const columns: string[] = [];
    const getters: ((r: Record<string, string>) => string)[] = [];

    if (hasCode)      { columns.push('Номенклатура'); getters.push(r => r['Номенклатура'] || ''); }
    if (hasName)      { columns.push('Наименование');  getters.push(r => r['Коммерческое'] || ''); }
    if (hasProcedure) { columns.push('Процедура');    getters.push(r => r['Процедура'] || ''); }
    if (hasEquipment) { columns.push('Аппарат');      getters.push(r => r['Аппарат'] || ''); }
    if (hasTime)      { columns.push('Время');        getters.push(r => r['Время'] || ''); }

    if (useGender) {
      columns.push('Цена (жен)');
      columns.push('Цена (муж)');
      getters.push(r => r['Цена_Жен'] || '');
      getters.push(r => r['Цена_Муж'] || '');
    } else {
      columns.push('Цена');
      getters.push(r => r['Цена_Общая'] || r['Цена_Жен'] || r['Цена_Муж'] || '');
    }

    const tableRows = rows.map(r => getters.map(get => get(r)));
    items.push({ title: category, columns, rows: tableRows });
  }

  return items;
}

// Для страницы общего прайса — все записи
export function getPriceItems(): PriceItem[] {
  return buildPriceItems(readCsv());
}

// Для страниц конкретных услуг — только строки с нужным Слаг_Услуги
export function getPriceItemsBySlug(slug: string): PriceItem[] {
  const filtered = readCsv().filter(r => r['Слаг_Услуги'] === slug);
  return buildPriceItems(filtered);
}
// src/utils/getImage.ts

// Ищем картинки в двух возможных папках.
// Включили больше форматов + заглавные варианты (.SVG, .JPG и т.д.)
const imagesAssets = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpeg,jpg,png,webp,avif,svg,gif,JPG,JPEG,PNG,WEBP,AVIF,SVG,GIF}',
  { eager: true }
);
const imagesSrc = import.meta.glob<{ default: ImageMetadata }>(
  '/src/images/**/*.{jpeg,jpg,png,webp,avif,svg,gif,JPG,JPEG,PNG,WEBP,AVIF,SVG,GIF}',
  { eager: true }
);

// Запоминаем, о каких путях уже предупреждали — чтобы не спамить в терминал
const warned = new Set<string>();

export function getImage(src: string) {
  if (!src || src.startsWith('http')) return null;

  // Проверяем оба возможных пути
  const pathAssets = `/src/assets${src}`;
  const pathSrc = `/src${src}`;

  if (imagesAssets[pathAssets]) {
    return imagesAssets[pathAssets].default;
  }

  if (imagesSrc[pathSrc]) {
    return imagesSrc[pathSrc].default;
  }

  // Предупреждаем один раз на каждый путь
  if (!warned.has(pathSrc)) {
    warned.add(pathSrc);

    // Диагностика: сколько всего картинок видит glob и примеры путей.
    // Если в списке НЕТ твоей папки — значит картинки лежат не в src/images,
    // а, скорее всего, в public/images (тогда это норма, и <img> сработает).
    const allKeys = [
      ...Object.keys(imagesAssets),
      ...Object.keys(imagesSrc),
    ];
    const sample = allKeys.slice(0, 5);

    console.warn(
      `Картинка не найдена!\n` +
      `Проверь эти пути в VS Code:\n` +
      `  1. ${pathAssets}\n` +
      `  2. ${pathSrc}\n` +
      `Всего картинок найдено glob-ом: ${allKeys.length}\n` +
      `Примеры путей из glob:\n${sample.map(k => '  • ' + k).join('\n')}`
    );
  }
  return null;
}
/**
 * generate-shows.mjs — генерирует public/shows.json (список слагов)
 * для кнопки «Смотреть случайный сериал».
 * Запускается автоматически перед `astro build` (npm run build).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dataPath = resolve(here, '../data.json');
const outPath = resolve(here, '../public/shows.json');

const data = JSON.parse(readFileSync(dataPath, 'utf-8'));
const slugs = data.items.map((it) => it.slug);

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(slugs));

console.log(`shows.json: ${slugs.length} слагов`);

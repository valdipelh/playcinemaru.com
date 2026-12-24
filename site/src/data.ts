import raw from '../data.json';

export interface Show {
  slug: string;
  title: string;
  titleOriginal: string | null;
  description: string | null;
  poster: string;
  backdrop: string | null;
  kpRating: string | null;
  kpVotes: string | null;
  imdbRating: string | null;
  kinopoiskId: string;
  imdbId: string | null;
}

interface DataFile {
  count: number;
  perPage: number;
  items: Show[];
}

const data = raw as DataFile;

export const shows: Show[] = data.items;
export const PER_PAGE = data.perPage;
export const TOTAL = shows.length;
export const TOTAL_PAGES = Math.ceil(TOTAL / PER_PAGE);

export const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://playcinemaru.com';
export const SITE_NAME = import.meta.env.PUBLIC_SITE_NAME ?? 'PlayCinemaRu.com';
export const METRIKA_ID = import.meta.env.PUBLIC_YANDEX_METRIKA ?? '';

/** «8.791» → «8,791» (формат старого сайта) */
export function ruDecimal(value: string | null | undefined): string {
  if (!value) return '';
  return value.replace('.', ',');
}

export function showUrl(slug: string): string {
  return `/show/${slug}/`;
}

/** Страница пагинации: 1 → «/», n → «/n/» */
export function pageUrl(page: number): string {
  return page <= 1 ? '/' : `/${page}/`;
}

export function getPage(page: number): Show[] {
  return shows.slice((page - 1) * PER_PAGE, page * PER_PAGE);
}

export interface WatchLink {
  name: string;
  icon: string;
  href: string;
  /** Полные литеральные Tailwind-классы кнопки (JIT не видит динамику) */
  classes: string;
}

/** Цвета кнопок — в точности как на старом playcinema.ru */
const BTN: Record<string, string> = {
  primary: 'bg-primary-600 hover:bg-primary-500 border-primary-500',
  orange: 'bg-orange-600 hover:bg-orange-500 border-orange-500',
  yellow: 'bg-yellow-600 hover:bg-yellow-500 border-yellow-500',
  red: 'bg-red-600 hover:bg-red-500 border-red-500',
  green: 'bg-green-600 hover:bg-green-500 border-green-500',
  blue: 'bg-blue-600 hover:bg-blue-500 border-blue-500',
  purple: 'bg-purple-600 hover:bg-purple-500 border-purple-500',
  pink: 'bg-pink-600 hover:bg-pink-500 border-pink-500',
  indigo: 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500',
};

/**
 * Кнопки просмотра — точно как на старом сайте.
 * Все зеркала Кинопоиска шли через /series/<id>/ (так было в оригинале).
 */
export function watchLinks(show: Show): WatchLink[] {
  const kp = show.kinopoiskId;
  const links: WatchLink[] = [
    {
      name: 'SerialMood',
      icon: '🎬',
      href: `https://serialmood.cc/show/${show.slug}/`,
      classes: BTN.primary,
    },
  ];
  if (kp) {
    // [название, иконка, цвет, домен] — как на старом сайте
    const mirrors: [string, string, keyof typeof BTN, string][] = [
      ['Kinopoisk', '🍊', 'orange', 'kinopoisk.ru'],
      ['Kinopoisk Gold', '🟡', 'yellow', 'kinopoisk.gold'],
      ['Kinopoisk Film', '🔴', 'red', 'kinopoisk.film'],
      ['Kinopoisk GG', '🟢', 'green', 'kinopoisk.gg'],
      ['Kinopoisk CX', '🔵', 'blue', 'kinopoisk.cx'],
      ['Kinopoisk K', '🟣', 'purple', 'kinopoiskkK.ru'],
      ['Kinopoisk VIP', '🟤', 'pink', 'kinopoisk.vip'],
      ['Kinopoisk CFD', '⚫', 'indigo', 'kinopoisk.cfd'],
    ];
    for (const [name, icon, color, domain] of mirrors) {
      links.push({ name, icon, href: `https://${domain}/series/${kp}/`, classes: BTN[color] });
    }
  }
  return links;
}

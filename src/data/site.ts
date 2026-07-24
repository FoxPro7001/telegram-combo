// Shared site data used across components and pages.

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface TelegramChannel {
  name: string;
  title: string;
  badgeClass: string;
  description: string;
  url: string;
}

export const navLinks: NavLink[] = [
  { href: '/tools/', label: 'Материалы' },
  { href: '/start/', label: 'С чего начать' },
  { href: 'https://t.me/codclub', label: 'Telegram', external: true },
  { href: '/account/', label: 'Войти' },
];

export const telegramChannels: TelegramChannel[] = [
  {
    name: 'Штаб',
    title: 'CodClub Штаб',
    badgeClass: 'badge-blue',
    description: 'Главные новости ИИ, обновления и анонсы. Только важное, без шума.',
    url: 'https://t.me/codclub_shtab',
  },
  {
    name: 'АнтиХаос',
    title: 'АнтиХаос',
    badgeClass: 'badge-green',
    description: 'Практические советы по применению ИИ в повседневных задачах.',
    url: 'https://t.me/codclub_antichaos',
  },
  {
    name: 'Бюро Решений',
    title: 'Бюро Решений',
    badgeClass: 'badge-purple',
    description: 'Разборы сложных кейсов и нестандартные применения нейросетей.',
    url: 'https://t.me/codclub_bureau',
  },
];

export const documentLinks: NavLink[] = [
  { href: '/legal/privacy/', label: 'Конфиденциальность' },
  { href: '/legal/offer/', label: 'Оферта' },
];

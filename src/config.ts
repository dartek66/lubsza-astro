/** Popular: theme configuration for the Lubsza Lokalnie community blog. */

export const SITE = {
  title: "Lubsza Lokalnie",
  tagline: "Nowoczesny blog o sprawach gminy Lubsza, lokalnych inicjatywach i codziennym życiu mieszkańców.",
  description: "Aktualności, historie, galeria zdjęć i archiwum artykułów dla mieszkańców gminy Lubsza.",
  brandName: "Lubsza",
  brandSub: "Lokalnie",
  logo: '/images/lubsza-logo.svg',
  favicon: '/images/lubsza-logo.svg',
  ogImage: '/images/lubsza-hero.svg',
  locale: 'pl-PL',
  landAcknowledgement: "Lubsza Lokalnie to obywatelski blog tworzony z myślą o mieszkańcach gminy Lubsza i okolicznych miejscowości.",
  community: { chat: { url: '/get-involved/', label: 'Dołącz do redakcji' } },
  coc: { contact: 'redakcja@example.com' },
};

/* UI strings. Translate your site by editing these values; keys map 1:1 to
   the Hugo theme's i18n/en.toml (see PARITY.md). */
export const STRINGS: Record<string, string> = {
  skipToContent: 'Przejdź do treści',
  primaryNav: 'Menu główne',
  toggleMenu: 'Przełącz menu',
  nextMeetup: 'Na pierwszym planie',
  venueTba: 'Miejsce do potwierdzenia',
  eventCancelled: 'Odwołane',
  rsvp: 'Zobacz',
  rsvpExternal: 'Czytaj więcej',
  allEvents: 'Wszystkie wydarzenia',
  allSpeakers: 'Wszyscy rozmówcy',
  allVenues: 'Wszystkie miejsca',
  allOrganizers: 'Cała redakcja',
  comingUp: 'Nadchodzące',
  upcomingEvents: 'Wydarzenia w gminie',
  upcomingLead: 'Zapowiedzi spotkań, konsultacji i lokalnych inicjatyw.',
  noUpcomingEvents: 'Brak wydarzeń w kalendarzu. Wróć wkrótce po nowe zapowiedzi.',
  lookingBack: 'Archiwum',
  pastEvents: 'Minione wydarzenia',
  venueWanted: 'Szukamy miejsca',
  confirmed: 'Potwierdzone',
  fromTheBlog: 'Najnowszy artykuł',
  latestFromCommunity: 'Co nowego w Lubszy',
  readTheBlog: 'Przejdź do archiwum',
  allPosts: 'Wszystkie artykuły',
  filterLabel: 'Filtr:',
  filterAll: 'Wszystkie',
  subscribeRss: 'RSS',
  subscribeCalendar: 'Kalendarz',
  watchRecording: 'Nagranie',
  viewSlides: 'Materiały',
  hasRecording: 'Dostępne nagranie',
  talks: 'Materiały',
  talksLead: 'Nagrania i materiały z lokalnych spotkań.',
  learnMore: 'Czytaj więcej',
  joinChat: 'Dołącz do redakcji',
  speakerInviteTitle: 'Masz temat?',
  speakerInviteBody: 'Napisz do nas, jeśli chcesz opisać lokalną inicjatywę albo wydarzenie.',
  subscribeRssTitle: 'Obserwuj nowe artykuły w czytniku RSS',
  noPosts: 'Nie ma jeszcze artykułów. Wróć wkrótce.',
  ourSpeaker: 'Rozmówca',
  minRead: '{n} min czytania',
  authorsBy: 'Autor',
  listSeparator: ', ',
  listSeparatorFinal: ' i ',
  posts: 'Artykuły',
  guest: 'Gość',
  website: 'Strona',
  checklist: 'Lista',
  copyCode: 'Kopiuj kod',
  checklistDone: 'gotowe',
  writtenBy: 'Autor: {name}',
  eyebrowBlog: 'Blog',
  eyebrowEvents: 'Wydarzenia',
  eyebrowAuthor: 'Autor',
  eyebrowDocs: 'Poradnik',
  eyebrowTag: 'Tag',
  taggedCount: '{n} artykuł(y) z tagiem {tag}',
  speakers: 'Rozmówcy',
  eyebrowSpeaker: 'Rozmówca',
  eyebrowOrganizer: 'Redakcja',
  sessionsBy: 'Materiały: {name}',
  eyebrowVenue: 'Miejsce',
  gettingThere: 'Dojazd i dostępność',
  wheelchairAccessible: 'Dostępne dla osób z niepełnosprawnościami',
  transit: 'Transport',
  parking: 'Parking',
  venueEvents: 'Wydarzenia w tym miejscu',
  beforeYouArrive: 'Przed przyjściem',
  postNavigation: 'Więcej artykułów',
  newerPost: 'Nowszy artykuł',
  olderPost: 'Starszy artykuł',
  paginationLabel: 'Paginacja',
  paginationPrev: 'Poprzednia',
  paginationNext: 'Następna',
};

export const PAGINATION = { pageSize: 10 };

export const SECTIONS_MAP = {
  authors: 'authors',
  team: 'organizers',
};

export const BRAND: Record<string, string> = {
  primary: "#2563eb",
  secondary: "#16a34a",
  surfaceWash: "#dbeafe",
  surfaceSoft: "#eff6ff",
  fontDisplay: "Inter, system-ui, sans-serif",
};

export const NAV: {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}[] = [
  { label: 'Start', href: '/' },
  { label: 'Aktualności', href: '/blog/' },
  { label: 'Galeria', href: '/galeria/' },
  { label: 'Archiwum', href: '/blog/' },
  { label: 'O portalu', href: '/about/' },
  { label: 'Dodaj temat', href: '/get-involved/' },
];

export const CTA = { label: 'Dodaj temat', url: '/get-involved/', icon: 'fa-solid fa-pen-to-square' };

export const SOCIAL = [
  { label: "Email", icon: "fa-solid fa-envelope", url: "mailto:redakcja@example.com" },
  { label: "RSS", icon: "fa-solid fa-rss", url: "/rss.xml" },
];

export const FOOTER = {
  tagline: "Lokalne sprawy, ludzie i zdjęcia w jednym miejscu.",
  credit: { label: 'Popular. An Astro theme by Mariatta.', url: 'https://popular.mariatta.ca/' },
  columns: [
    { title: 'Portal', links: [
      { label: 'Aktualności', href: '/blog/' },
      { label: 'Galeria', href: '/galeria/' },
      { label: 'O portalu', href: '/about/' },
    ]},
    { title: 'Społeczność', links: [
      { label: 'Dodaj temat', href: '/get-involved/' },
      { label: 'Kodeks dyskusji', href: '/code-of-conduct/' },
      { label: 'RSS', href: '/rss.xml' },
    ]},
    { title: 'Propozycje rozwoju', links: [
      { label: 'Archiwum artykułów', href: '/blog/' },
      { label: 'Kalendarz wydarzeń', href: '/events/' },
    ]},
  ],
};

/** Support box at the bottom of blog posts, null hides it. */
export const SUPPORT = {
  badge: 'Masz informację?',
  text: 'Wyślij temat, zdjęcie albo krótką relację z wydarzenia w gminie Lubsza.',
  ctas: [{ label: 'Napisz do redakcji', url: 'mailto:redakcja@example.com', variant: 'primary' }],
};

/** Section list-page headers. */
export const SECTIONS = {
  blog: { eyebrow: 'Aktualności', title: 'Archiwum artykułów', lead: 'Wszystkie wpisy z portalu Lubsza Lokalnie, od najnowszych do najstarszych.' },
  events: { eyebrow: 'Kalendarz', title: 'Wydarzenia lokalne', lead: 'Zapowiedzi inicjatyw, spotkań i wydarzeń w gminie Lubsza.' },
  organizers: { eyebrow: 'Redakcja', title: 'Zespół portalu', lead: 'Osoby odpowiedzialne za prowadzenie i moderację portalu.' },
  speakers: { eyebrow: 'Rozmówcy', title: 'Lokalni rozmówcy', lead: 'Mieszkańcy i goście, których historie pojawiły się na portalu.' },
  venues: { eyebrow: 'Miejsca', title: 'Miejsca w gminie', lead: 'Przestrzenie, o których piszemy lub w których odbywają się wydarzenia.' },
};

export const HOME = {
  hero: {
    eyebrow: "Gmina Lubsza · Lokalny blog · Galeria",
    title: "Lubsza Lokalnie, nowoczesny portal dla mieszkańców",
    lead: "Czytaj najnowsze artykuły, odkrywaj lokalne inicjatywy i dodawaj własne tematy do wspólnego archiwum gminy Lubsza.",
    image: '/images/lubsza-hero.svg',
    imageAlt: 'Ilustracja portalu Lubsza Lokalnie',
    ctas: [
      { label: 'Czytaj najnowsze', url: '/blog/', icon: 'fa-solid fa-newspaper', variant: 'primary' },
      { label: 'Dodaj artykuł', url: '/get-involved/', variant: 'outline' },
    ],
  },
  stats: [{ value: "4", label: "startowe artykuły" }, { value: "1", label: "galeria" }, { value: "RSS", label: "dla czytelników" }, { value: "PL", label: "język portalu" }],
  nextPostsHead: { eyebrow: 'Archiwum', title: 'Następne artykuły' },
  tagsHead: { eyebrow: 'Tematy', title: 'Przeglądaj po tagach' },
  featuresHead: { eyebrow: 'Co znajdziesz', title: "Portal gotowy do rozbudowy", lead: 'Na start przygotowano blog, archiwum, galerię i miejsce na zgłoszenia od mieszkańców.' },
  features: [
    { icon: "fa-solid fa-newspaper", title: "Artykuły", body: "Publikuj wiadomości, wywiady, relacje i zapowiedzi z miejscowości gminy Lubsza." },
    { icon: "fa-solid fa-box-archive", title: "Archiwum", body: "Wszystkie wpisy trafiają do archiwum bloga z tagami i kanałem RSS." },
    { icon: "fa-solid fa-images", title: "Galeria", body: "Dodawaj zdjęcia z wydarzeń, plenerów i inicjatyw mieszkańców." },
  ],
  getInvolved: {
    eyebrow: 'Współtwórz portal',
    title: "Masz zdjęcie, temat albo relację z Lubszy?",
    lead: "Prześlij pomysł redakcji. Kolejnym krokiem może być panel CMS, na przykład Keystatic albo Decap CMS, żeby dodawać wpisy bez edycji kodu.",
    ctas: [
      { label: 'Zaproponuj temat', url: '/get-involved/', variant: 'primary' },
      { label: 'O portalu', url: '/about/', variant: 'outline' },
    ],
  },
};

/** Demo-only switcher bar; the starter never shows it. */
export const DEMO_BAR = null;

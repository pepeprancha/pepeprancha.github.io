import { site, type Lang } from '../data/site';

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'work.title': 'Selected work',
    'work.all': 'All work',
    'meta.role': 'Role',
    'meta.year': 'Year',
    'meta.status': 'Status',
    'meta.field': 'Field',
    'meta.stack': 'Built with',
    'meta.links': 'Links',
    'about.title': 'About',
    'about.now': 'Now',
    'contact.title': 'Contact',
    'contact.cta': 'Say hi',
    'notFound.title': 'Nothing here.',
    'notFound.back': 'Back home',
    'lang.switch': 'Português',
  },
  pt: {
    'nav.work': 'Projetos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'work.title': 'Projetos',
    'work.all': 'Todos os projetos',
    'meta.role': 'Papel',
    'meta.year': 'Ano',
    'meta.status': 'Situação',
    'meta.field': 'Área',
    'meta.stack': 'Feito com',
    'meta.links': 'Links',
    'about.title': 'Sobre',
    'about.now': 'Agora',
    'contact.title': 'Contato',
    'contact.cta': 'Fale comigo',
    'notFound.title': 'Nada por aqui.',
    'notFound.back': 'Voltar ao início',
    'lang.switch': 'English',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

/** Build a link for a language. English lives at the root, others under /<lang>/. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

/** Route params for every published language. */
export function langPaths() {
  return site.languages.map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
    props: { lang: lang as Lang },
  }));
}

export function otherLang(lang: Lang): Lang | null {
  const others = site.languages.filter((l) => l !== lang);
  return others.length ? (others[0] as Lang) : null;
}

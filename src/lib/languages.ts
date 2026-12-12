export const names = {
  en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', pl: 'Polski',
  'pt-BR': 'Português (Brasil)', ru: 'Русский',
} as const
export type Language = keyof typeof names
export const languages = Object.keys(names) as Language[]

export const pages = {
  home: { en: '/', de: '/de/', es: '/es/', fr: '/fr/', pl: '/pl/', 'pt-BR': '/pt-br/', ru: '/ru/' },
  firstRun: {
    en: '/wiki/getting-started/', de: '/de/wiki/einstieg/', es: '/es/wiki/primeros-pasos/',
    fr: '/fr/wiki/debuter/', pl: '/pl/wiki/pierwsze-kroki/', 'pt-BR': '/pt-br/wiki/primeiros-passos/', ru: '/ru/wiki/start/',
  },
  faq: Object.fromEntries(languages.map(lang => [lang, lang === 'en' ? '/wiki/faq/' : `/${lang.toLowerCase()}/wiki/faq/`])) as Record<Language, string>,
} satisfies Record<string, Record<Language, string>>

export function pageLanguage(url: URL): Language {
  const prefix = url.pathname.split('/')[1]
  return languages.find(lang => lang.toLowerCase() === prefix) ?? 'en'
}

export function translatedPaths(url: URL) {
  const path = url.pathname.replace(/\/?$/, '/')
  return Object.values(pages).find(paths => paths[pageLanguage(url)] === path)
}

// English and German have existing static route files.
export const additionalLanguages = languages.filter(lang => lang !== 'en' && lang !== 'de')

import en from '../i18n/en.json';
import es from '../i18n/es.json';

export type Lang = 'es' | 'en';

/** Textos de la portada por idioma. */
export const texts = { es, en } satisfies Record<Lang, typeof es>;

/** Prefijo de ruta de cada idioma: español en la raíz, inglés en /en. */
export const localePrefix = (lang: Lang) => (lang === 'es' ? '' : `/${lang}`);

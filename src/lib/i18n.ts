import toolkitEn from '@computer-science-practice/toolkit/i18n/en.json';
import toolkitEs from '@computer-science-practice/toolkit/i18n/es.json';
import en from '../i18n/en.json';
import es from '../i18n/es.json';

export type Lang = 'es' | 'en';

/** Textos de la portada por idioma. */
export const texts = { es, en } satisfies Record<Lang, typeof es>;

/** Textos comunes de toolkit (nombres de las secciones de las asignaturas). */
export const toolkitTexts: Record<Lang, Record<string, string>> = { es: toolkitEs, en: toolkitEn };

/** Prefijo de ruta de cada idioma: español en la raíz, inglés en /en. */
export const localePrefix = (lang: Lang) => (lang === 'es' ? '' : `/${lang}`);

// @ts-check
import { SITE } from '@computer-science-practice/toolkit/project';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: SITE,
	i18n: {
		locales: ['es', 'en'],
		defaultLocale: 'es',
		routing: { prefixDefaultLocale: false },
	},
});

import {
	CONCEPT_INDEX,
	GITHUB_ORG,
	SITE,
	SUBJECT_MANIFEST,
	SUBJECT_TOPIC,
} from '@computer-science-practice/toolkit/project';
import areas from '../data/materias.json';
import { texts, type Lang } from './i18n';

export interface Subject {
	slug: string;
	name: { es: string; en: string };
	description: { es: string; en: string };
	url: string;
	/** Dirección del logo de la asignatura, si tiene. */
	icon?: string;
}

interface Repo {
	name: string;
	archived: boolean;
	topics?: string[];
}

let cache: Promise<Subject[]> | undefined;

/**
 * Asignaturas publicadas: repositorios de la organización con la etiqueta de asignatura
 * cuya ficha (`subject.json`) ya está en la web. Se calcula una vez por compilación.
 */
export function getSubjects(): Promise<Subject[]> {
	cache ??= loadSubjects();
	return cache;
}

/**
 * Asignaturas publicadas, agrupadas por materia y en el orden de `data/materias.json`. Las materias sin
 * asignaturas no salen, y las asignaturas que no están en el archivo van en un grupo final.
 */
export async function getSubjectGroups(lang: Lang): Promise<{ name: string; subjects: Subject[] }[]> {
	const subjects = await getSubjects();
	const bySlug = new Map(subjects.map((subject) => [subject.slug, subject]));
	const listed = new Set(areas.flatMap((area) => area.subjects as string[]));
	const others = subjects
		.filter(({ slug }) => !listed.has(slug))
		.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));

	return [
		...areas.map((area) => ({
			name: area.name[lang],
			subjects: (area.subjects as string[]).map((slug) => bySlug.get(slug)).filter((subject) => subject !== undefined),
		})),
		{ name: texts[lang].subjects.others, subjects: others },
	].filter((group) => group.subjects.length > 0);
}

async function loadSubjects(): Promise<Subject[]> {
	let repos: Repo[];
	try {
		repos = await listRepos();
	} catch (error) {
		// En la CI no se publica una portada sin asignaturas por un fallo de red o de la API.
		if (process.env.CI) throw error;
		console.warn(`[portada] No se pudo consultar GitHub; se compila sin asignaturas. ${error}`);
		return [];
	}

	const candidates = repos.filter((repo) => !repo.archived && repo.topics?.includes(SUBJECT_TOPIC));
	const subjects = await Promise.all(candidates.map((repo) => loadManifest(repo.name)));
	return subjects.filter((subject): subject is Subject => subject !== null);
}

async function listRepos(): Promise<Repo[]> {
	const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

	const response = await fetch(
		`https://api.github.com/orgs/${GITHUB_ORG}/repos?type=public&per_page=100`,
		{ headers },
	);
	if (!response.ok) throw new Error(`API de GitHub: ${response.status} ${response.statusText}`);
	return response.json();
}

/** Ficha publicada de una asignatura, o null si todavía no se ha desplegado. */
async function loadManifest(slug: string): Promise<Subject | null> {
	const url = `${SITE}/${slug}/`;
	try {
		const response = await fetch(`${url}${SUBJECT_MANIFEST}`);
		if (!response.ok) return null;
		const manifest = await response.json();
		// El logo viene como ruta desde la dirección de la asignatura.
		const icon = typeof manifest.icon === 'string' ? new URL(manifest.icon, url).href : undefined;
		return { ...manifest, slug, url, icon };
	} catch {
		return null;
	}
}

/** Conceptos de una asignatura, como los publica (`conceptos.json`): nombre y alias de cada ficha. */
export interface ConceptIndex {
	slug: string;
	name: { es: string; en: string };
	concepts: { id: string; nombre: { es: string; en: string }; alias?: { es: string[]; en: string[] } }[];
}

/**
 * Los conceptos de todas las asignaturas publicadas, para el buscador. Una asignatura que todavía
 * no publica los suyos se salta.
 */
export async function getConceptIndexes(): Promise<ConceptIndex[]> {
	const subjects = await getSubjects();
	const indexes = await Promise.all(subjects.map((subject) => loadConceptIndex(subject)));
	return indexes.filter((index): index is ConceptIndex => index !== null);
}

async function loadConceptIndex(subject: Subject): Promise<ConceptIndex | null> {
	try {
		const response = await fetch(`${subject.url}${CONCEPT_INDEX}`);
		if (!response.ok) return null;
		const index = await response.json();
		return { slug: subject.slug, name: subject.name, concepts: index.concepts ?? [] };
	} catch {
		return null;
	}
}

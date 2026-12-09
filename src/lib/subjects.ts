import {
	GITHUB_ORG,
	SITE,
	SUBJECT_MANIFEST,
	SUBJECT_TOPIC,
} from '@computer-science-practice/toolkit/project';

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

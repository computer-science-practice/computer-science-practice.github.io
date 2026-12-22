// Los conceptos de todas las asignaturas (/conceptos.json), para el buscador de la portada. Se
// junta al compilar, a partir del `conceptos.json` que publica cada asignatura.
import { getConceptIndexes } from '../lib/subjects';

export async function GET() {
	return new Response(JSON.stringify(await getConceptIndexes()), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
}

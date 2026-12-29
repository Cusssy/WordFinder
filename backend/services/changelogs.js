import { getChangelogs } from './database.js';

export async function obtenerChangelogs() {
    const entries = await getChangelogs();
    return entries.reverse();
}

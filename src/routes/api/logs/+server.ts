import { json } from '@sveltejs/kit';
import { readFile } from 'node:fs/promises';
import { BACKUP_LOG } from '$lib/server/config';
import { type JsonFormat } from '$lib/types';
import { formatDate } from '$lib/utils';

export async function GET() {
	let text: string;
	try {
		text = await readFile(BACKUP_LOG, 'utf8');
	} catch (err) {
		console.error(err);
		return json([]);
	}

	const results: JsonFormat[] = [];
	for (const line of text.split('\n')) {
		if (!line.trim()) continue;
		try {
			results.push(JSON.parse(line));
		} catch {
			continue;
		}
	}

	// Convert it to a format that CalendarMap can accept
	const tmpData: Record<string, JsonFormat[]> = {};
	for (const run of results) {
		const day = formatDate(new Date(run.started));

		(tmpData[day] ??= []).push(run);
	}

	return json(tmpData);
}

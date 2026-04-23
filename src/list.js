import { listEntries } from './db.js';

export function listSources() {
  const entries = listEntries();
  const sources = [...new Set(entries.map((e) => e.source))];
  return sources;
}

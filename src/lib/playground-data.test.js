import { describe, expect, it } from 'bun:test';
import { existsSync } from 'node:fs';
import requested from './playground-requested.json';
import { playgroundApps } from './playground-data';

describe('pasted MCP catalog coverage', () => {
  for (const entry of requested) {
    it(`includes ${entry.id}: ${entry.name} with a logo and copyable link`, () => {
      const app = playgroundApps.find(row => row.id === entry.id);
      expect(app?.name).toBe(entry.name);
      expect(app?.logo && existsSync(`public${app.logo}`)).toBe(true);
      expect(app?.endpoint || app?.docs).toMatch(/^https:\/\//);
    });
  }
  it('preserves both Redis entries and the BigQuery aliases', () => {
    expect(requested.filter(row => row.name === 'Redis')).toHaveLength(2);
    expect(playgroundApps.some(row => row.name === 'BigQuery')).toBe(true);
    expect(playgroundApps.some(row => row.name === 'Google BigQuery')).toBe(true);
  });
});
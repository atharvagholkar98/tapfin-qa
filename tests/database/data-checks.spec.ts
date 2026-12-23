import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { Client } from 'pg';
import { databaseConfig } from '../../utils/database';
import { loadDatasets } from '../../utils/load-datasets';

const sql = readFileSync(
  path.resolve(__dirname, '../../sql/data_checks.sql'),
  'utf8',
);
const checks = new Map<string, string>();
for (const section of sql.split(/^-- check: /m).slice(1)) {
  const [name, ...query] = section.split('\n');
  checks.set(name.trim(), query.join('\n').trim());
}

function getCheck(name: string): string {
  const query = checks.get(name);
  if (!query) {
    throw new Error(`Missing SQL data check: ${name}`);
  }
  return query;
}

let client: Client;

test.beforeEach(async () => {
  client = new Client(databaseConfig);
  await client.connect();
  await client.query('CREATE TEMP TABLE dataset_scope (id INTEGER)');
  await client.query('SET search_path TO pg_temp');
  await loadDatasets(client);
});

test.afterEach(async () => {
  await client.end();
});

test('assets have telemetry on 20 December 2026', async () => {
  const result = await client.query(getCheck('missing_telemetry'), ['2026-12-20']);

  expect(result.rows, 'Assets without telemetry on 2026-12-20').toEqual([]);
});

test('telemetry has no duplicate readings', async () => {
  const result = await client.query(getCheck('duplicate_readings'));

  expect(result.rows, 'Duplicate asset and timestamp readings').toEqual([]);
});

test('odometer readings do not move backwards', async () => {
  const result = await client.query(getCheck('backwards_readings'));

  expect(result.rows, 'Consecutive odometer readings that move backwards').toEqual([]);
});

test('daily distance uses the range of readings per asset', async () => {
  const result = await client.query(getCheck('daily_distance'));

  expect(result.rows).toEqual([
    { asset_id: 'A1', reading_date: '2026-12-20', distance_km: '75' },
    { asset_id: 'A2', reading_date: '2026-12-20', distance_km: '60' },
    { asset_id: 'A3', reading_date: '2026-12-20', distance_km: '50' },
  ]);
});

test('organisation distances reconcile with daily reports', async () => {
  const result = await client.query<{
    org_id: string;
    report_date: string;
    computed_km: string | null;
    reported_km: string | null;
    difference_km: string | null;
  }>(getCheck('organisation_totals'));
  const differences = result.rows.filter((row) =>
    row.computed_km === null || row.reported_km === null ||
    row.difference_km === null || Number(row.difference_km) !== 0,
  );

  expect(result.rows.length, 'At least one organisation total must be available').toBeGreaterThan(0);
  expect(differences, 'Organisation totals missing or differing from the daily report').toEqual([]);
});

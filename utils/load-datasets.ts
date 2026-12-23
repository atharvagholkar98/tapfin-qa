import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Client } from 'pg';

const root = path.resolve(__dirname, '..');

async function readCsv(
  fileName: string,
  expectedHeaders: string[],
): Promise<string[][]> {
  const contents = await readFile(
    path.join(root, 'test-data', 'database', fileName),
    'utf8',
  );
  const lines = contents.replace(/^\uFEFF/, '').split(/\r?\n/);
  while (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }
  const headers = lines.shift()?.split(',');
  if (!headers || headers.join(',') !== expectedHeaders.join(',')) {
    throw new Error(`Unexpected CSV headers in ${fileName}`);
  }

  return lines.map((line, index) => {
    const values = line.split(',');
    if (line.includes('"') || values.length !== headers.length) {
      throw new Error(`Unsupported or invalid CSV row ${index + 2} in ${fileName}`);
    }
    return values;
  });
}

export async function loadDatasets(client: Client): Promise<void> {
  const assets = await readCsv('assets.csv', [
    'asset_id', 'org_id', 'vehicle_type', 'financed_by',
  ]);
  const telemetry = await readCsv('telemetry.csv', [
    'asset_id', 'reading_ts', 'odometer_km', 'battery_soc',
  ]);
  const dailyReport = await readCsv('daily_report.csv', [
    'report_date', 'org_id', 'total_km',
  ]);

  const schema = await readFile(path.join(root, 'sql', 'schema.sql'), 'utf8');
  const loadAssets = await readFile(path.join(root, 'sql', 'load_assets.sql'), 'utf8');
  const loadTelemetry = await readFile(path.join(root, 'sql', 'load_telemetry.sql'), 'utf8');
  const loadDailyReport = await readFile(path.join(root, 'sql', 'load_daily_report.sql'), 'utf8');

  await client.query('BEGIN');
  try {
    await client.query(schema);
    for (const row of assets) {
      await client.query(loadAssets, row);
    }
    for (let index = 0; index < telemetry.length; index += 1) {
      await client.query(loadTelemetry, [index + 1, ...telemetry[index]]);
    }
    for (const row of dailyReport) {
      await client.query(loadDailyReport, row);
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}

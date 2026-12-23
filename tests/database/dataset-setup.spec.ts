import { expect, test } from '@playwright/test';
import { Client } from 'pg';
import { databaseConfig } from '../../utils/database';
import { loadDatasets } from '../../utils/load-datasets';

test('load the assignment datasets into PostgreSQL', async () => {
  const client = new Client(databaseConfig);

  try {
    await client.connect();
    await loadDatasets(client);
    await loadDatasets(client);

    const counts = await client.query<{
      assets: number;
      telemetry: number;
      unique_telemetry: number;
      daily_report: number;
    }>(`
      SELECT
        (SELECT COUNT(*)::INTEGER FROM assets) AS assets,
        (SELECT COUNT(*)::INTEGER FROM telemetry) AS telemetry,
        (SELECT COUNT(DISTINCT (asset_id, reading_ts))::INTEGER FROM telemetry) AS unique_telemetry,
        (SELECT COUNT(*)::INTEGER FROM daily_report) AS daily_report
    `);
    expect(counts.rows[0], 'Rerunning the loader must preserve duplicate CSV readings').toEqual({
      assets: 4,
      telemetry: 9,
      unique_telemetry: 8,
      daily_report: 2,
    });
  } finally {
    await client.end();
  }
});

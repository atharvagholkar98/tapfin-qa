import { expect, test } from '@playwright/test';
import { Client } from 'pg';
import { databaseConfig } from '../../utils/database';

test('PostgreSQL connects to the configured database', async () => {
  const client = new Client(databaseConfig);

  try {
    await client.connect();
    const result = await client.query<{ database: string; user: string }>(
      'SELECT current_database() AS database, current_user AS "user"',
    );

    expect(result.rows[0].database).toBe(process.env.DB_NAME);
    expect(result.rows[0].user).toBe(process.env.DB_USER);
  } finally {
    await client.end();
  }
});

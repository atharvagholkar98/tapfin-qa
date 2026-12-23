import type { ClientConfig } from 'pg';

const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD } = process.env;

if (!DB_HOST || !DB_PORT || !DB_NAME || !DB_USER || !DB_PASSWORD) {
  throw new Error(
    'Set DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASSWORD in .env or the environment.',
  );
}

const port = Number(DB_PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('DB_PORT must be a valid port number between 1 and 65535.');
}

export const databaseConfig: ClientConfig = {
  host: DB_HOST,
  port,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASSWORD,
};

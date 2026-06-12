import 'dotenv/config';
import { createConnection } from 'mysql2/promise';

function getDatabaseName(): string {
  const databaseName = process.env.DB_DATABASE ?? 'nest_rest_api';

  if (!/^[a-zA-Z0-9_]+$/.test(databaseName)) {
    throw new Error(
      'DB_DATABASE must contain only letters, numbers, and underscores',
    );
  }

  return databaseName;
}

async function createDatabase() {
  const databaseName = getDatabaseName();
  const connection = await createConnection({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USERNAME ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await connection.end();
}

createDatabase().catch((error) => {
  console.error(error);
  process.exit(1);
});

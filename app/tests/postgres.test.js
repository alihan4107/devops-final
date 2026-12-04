const { Client } = require("pg");

const postgresTest =
  process.env.PGHOST && process.env.PGDATABASE
    ? test
    : test.skip;

postgresTest(
  "PostgreSQL service is ready and accepts queries",
  async () => {
    const client = new Client({
      host: process.env.PGHOST,
      port: Number(process.env.PGPORT || 5432),
      user: process.env.PGUSER,
      password: process.env.PGPASSWORD,
      database: process.env.PGDATABASE,
      connectionTimeoutMillis: 5000
    });

    let connected = false;

    try {
      await client.connect();
      connected = true;

      const result = await client.query("SELECT 1 AS value");

      expect(result.rows[0].value).toBe(1);
    } finally {
      if (connected) {
        await client.end();
      }
    }
  }
);

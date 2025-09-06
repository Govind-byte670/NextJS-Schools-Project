import mysql from "mysql2/promise";

let pool;

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: 4000,
      waitForConnections: true,
      connectionLimit: 10,
      namedPlaceholders: true,
      ssl: {
        minVersion: "TLSv1.2", // enforce secure TLS
        rejectUnauthorized: true, // verifies certificate
      },
    });
  }
  return pool;
}

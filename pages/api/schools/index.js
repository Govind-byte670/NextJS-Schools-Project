import { getPool } from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { name, address, city, state, contact, email_id, image } = req.body;

      if (
        !name ||
        !address ||
        !city ||
        !state ||
        !contact ||
        !email_id ||
        !image
      ) {
        return res.status(400).json({ error: "All fields are required." });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email_id)) {
        return res.status(400).json({ error: "Invalid email." });
      }

      const pool = getPool();
      const [result] = await pool.query(
        "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, image, email_id]
      );

      return res.status(200).json({ id: result.insertId });
    } catch (dbErr) {
      console.error("DB Error:", dbErr);
      return res.status(500).json({ error: "Database error." });
    }
  } else if (req.method === "GET") {
    try {
      const pool = getPool();
      const [rows] = await pool.query(
        "SELECT id, name, address, city, image FROM schools ORDER BY id DESC"
      );
      return res.status(200).json(rows);
    } catch (dbErr) {
      console.error("DB Error:", dbErr);
      return res.status(500).json({ error: "Database error." });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end("Method Not Allowed");
  }
}

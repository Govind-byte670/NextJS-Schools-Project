import { getPool } from "../../../lib/db";
import formidable from "formidable";
import fs from "fs";
import path from "path";

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method === "POST") {
    const form = formidable({ multiples: false, keepExtensions: true });
    const uploadDir = path.join(process.cwd(), "public", "schoolImages");
    await fs.promises.mkdir(uploadDir, { recursive: true });

    form.parse(req, async (err, fields, files) => {
      try {
        if (err) return res.status(400).json({ error: "Invalid form data." });

        const name = (fields.name || "").toString().trim();
        const address = (fields.address || "").toString().trim();
        const city = (fields.city || "").toString().trim();
        const state = (fields.state || "").toString().trim();
        const contact = (fields.contact || "").toString().trim();
        const email_id = (fields.email_id || "").toString().trim();

        if (!name || !address || !city || !state || !contact || !email_id) {
          return res.status(400).json({ error: "All fields are required." });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email_id)) {
          return res.status(400).json({ error: "Invalid email." });
        }

        let imageFile = files.image;
        if (!imageFile)
          return res.status(400).json({ error: "Image is required." });

        // Normalize image file (sometimes formidable wraps in array)
        if (Array.isArray(imageFile)) imageFile = imageFile[0];

        // Determine extension
        let ext = path.extname(imageFile.originalFilename || "").toLowerCase();
        if (!ext && imageFile.mimetype) {
          switch (imageFile.mimetype) {
            case "image/jpeg":
              ext = ".jpg";
              break;
            case "image/png":
              ext = ".png";
              break;
            case "image/webp":
              ext = ".webp";
              break;
          }
        }

        const allowed = [".png", ".jpg", ".jpeg", ".webp"];
        if (!allowed.includes(ext)) {
          return res.status(400).json({ error: "Unsupported image type." });
        }

        // Create unique filename
        const filename = `${Date.now()}${ext}`;
        const filepath = path.join(uploadDir, filename);

        // Move file from temp location to uploadDir
        await fs.promises.rename(imageFile.filepath, filepath);

        const imagePath = `/schoolImages/${filename}`;

        const pool = getPool();
        const [result] = await pool.query(
          "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [name, address, city, state, contact, imagePath, email_id]
        );
        return res.status(200).json({ id: result.insertId, image: imagePath });
      } catch (dbErr) {
        console.error("DB Error:", dbErr);
        return res.status(500).json({ error: "Database error." });
      }
    });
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

# Next.js Schools Mini-Project

Two pages:
- `/addSchool` – form to add schools (React Hook Form + Yup validation, image upload to `public/schoolImages`)
- `/showSchools` – product-style grid showing name, address, city, and image

## MySQL Table

```sql
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(20) NOT NULL,
  image TEXT NOT NULL,
  email_id TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Note:** `contact` is stored as `VARCHAR` to preserve leading zeros and formatting.

## Setup

1. Create `.env.local` in the project root:
   ```env
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=yourpassword
   MYSQL_DATABASE=schoolsdb
   ```

2. Install deps and run:
   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:3000/addSchool` to add entries and `http://localhost:3000/showSchools` to view.

## Deployment Notes

- **Vercel/Netlify file writes:** Uploading images to the server filesystem (`public/schoolImages`) will not persist on most serverless hosts. For production hosting, either:
  - Deploy on a traditional Node server (e.g., VPS) where disk persists, **or**
  - Swap image storage to a cloud bucket (S3/Cloudinary) and save only the image URL in MySQL.

The code is written to disk for local dev or persistent Node hosting. To adapt for cloud storage, replace the file-copy block in `pages/api/schools/index.js` with an uploader to your storage provider.

# NextJS Schools Project

A mini-project built with **Next.js** to manage school data. Users can add schools with details and an image, and view the list of schools in a responsive grid layout.

---

## 🔗 GitHub Repo

[https://github.com/Govind-byte670/NextJS-Schools-Project]

## 🌐 Hosted Project

[https://nextjs-schools-project.vercel.app/]

---

## 🛠 Tech Stack

- **Frontend:** Next.js (React + API Routes)
- **Database:** TiDB Cloud (MySQL-compatible)
- **Image Hosting:** Cloudinary
- **Deployment:** Vercel
- **Form Validation:** react-hook-form + yup
- **Styling:** TailwindCSS

---

## 📦 Features

1. **Add School** – Form with validation and image upload.
2. **Show Schools** – Grid display of name, address, city, and image.

---

## ⚡ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Govind-byte670/NextJS-Schools-Project.git
cd NextJS-Schools-Project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a .env.local file in the project root:

# TiDB Cloud Database Credentials

DB_HOST=your_tidb_host
DB_PORT=your_tidb_port
DB_USER=your_tidb_username
DB_PASSWORD=your_tidb_password
DB_NAME=nextjs_schools

# Cloudinary Credentials

NEXT_PUBLIC_CLOUDINARY_CLOUD=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_PRESET=your_unsigned_upload_preset

### 4. Run Locally

```bash
npm run dev
```

Visit http://localhost:3000
to view the project.

### 5. TiDB Cloud Database Setup

Create a TiDB Cloud cluster.

Create a database named nextjs_schools.

Create schools table:

CREATE TABLE schools (
id INT AUTO_INCREMENT PRIMARY KEY,
name TEXT,
address TEXT,
city TEXT,
state TEXT,
contact VARCHAR(15),
image TEXT,
email_id TEXT
);

### 6. Cloudinary Setup

Create a Cloudinary account.

Create an unsigned upload preset under Settings → Upload → Upload Presets.

Add your cloud name and preset name to .env.local.

Images uploaded via the form are stored in Cloudinary and the URL saved in TiDB.

### 7. Deploy to Vercel

Create a project on Vercel

Connect your GitHub repository.

Add the same environment variables in the Vercel dashboard.

Deploy the project.

The API routes and frontend will work serverlessly.

### 👨‍💻 Author

Govind Raghav

---

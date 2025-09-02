# Golden — a tiny Instagram-style app (MERN)

Features: sign up/login (JWT), create post with image upload, feed, likes, profile grid.

## Quick start
### 1) Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Make sure MongoDB is running (default: `mongodb://localhost:27017/golden`).

### 2) Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## Notes
- Images are stored locally in `server/uploads` and served at `/uploads/<filename>`.
- In production, use a real image store (S3/Cloudinary), HTTPS, and secure JWT secrets.
- This is a learning template, not a production clone of Instagram.
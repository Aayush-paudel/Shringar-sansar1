# Shringar Sansar Deployment Guide

## Prerequisites
- Node.js 20+ installed
- NPM installed

## 1. Local Setup / Custom Server
1. Unzip the package.
2. Run `npm install` to install dependencies.
3. Run `npx prisma db push` to initialize the database.
4. Run `npm run build` to create the production app.
5. Run `npm start` to go live.

## 2. Vercel Deployment (Easiest)
1. Push this code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Add these **Environment Variables** in the Vercel dashboard:
   - `DATABASE_URL`: (Use a PostgreSQL link from Supabase or Neon for Vercel)
   - `JWT_SECRET`: A long random string.

## 3. Database
- **Development**: Uses SQLite (`dev.db` file).
- **Production**: For a real website with many users, I recommend switching `provider = "sqlite"` to `provider = "postgresql"` in `prisma/schema.prisma` and using a hosted database.

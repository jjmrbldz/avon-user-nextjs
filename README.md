<div align="center"><strong>Next.js 15 Avon E-Commerce</strong></div>
<div align="center">Built with the Next.js App Router</div>

## Overview

Tech stack:

- Framework - [Next.js (App Router)](https://nextjs.org)
- Language - [TypeScript](https://www.typescriptlang.org)
- Database - [MySQL](https://www.mysql.com/)
- Authentication - [JWT](https://jwt.io/introduction)
- Styling - [Tailwind CSS](https://tailwindcss.com)
- Components - [Headless UI](https://headlessui.com/),

This Project uses the new Next.js App Router.

## Database Connection

Uses `mysql2/promise` with `mysql.createPool()` for efficient connection pooling.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/avonpateros/avon-user-nextjs.git
   cd avon-user-nextjs
   ```

2. Install dependencies:
   ```bash
   npm install  # or yarn install
   ```

3. Set up the `.env.local` file:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=1234
   DB_NAME=avonpateros
   JWT_SECRET=my_secret_key

   NEXT_PUBLIC_API_URL=http://localhost:3001
   NEXT_PUBLIC_UPLOAD_URL=http://localhost:3000
   ```

4. Run the development server:
   ```bash
   npm run dev  # or yarn dev
   ```

## File Uploads

Uploaded file names are stored in MySQL and actual file is stored in `{admin_dashboard_host}/public/uploads` directory.

## Folder Structure

```
├── components/          # Reusable UI components
├── lib/                 # Utility functions, Database Connection, Types
├── app/                 # Next.js App Router pages and layouts
├── public/              # Static assets
├── .env.local           # Environment variables
└── README.md            # Project documentation
```
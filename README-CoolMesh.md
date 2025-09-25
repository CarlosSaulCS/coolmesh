CoolMesh — Full-stack Next.js App

Run locally (Windows PowerShell)

1) Install dependencies:
   npm install

2) Configure env:
   Copy .env.example to .env and adjust values. Ensure DATABASE_URL is set to file:./dev.db

3) Initialize DB:
   npm run prisma:migrate
   npm run seed

4) Start dev server:
   npm run dev

Admin CSV export
- Set ADMIN_USER and ADMIN_PASS in .env, then visit /admin and the CSV links. Your browser will prompt for Basic Auth.

API endpoints
- POST /api/preorders { name, email, quantity, variant, ... }
- POST /api/contact { name, email, subject, message }
- POST /api/newsletter { email }

Email notifications (optional)
- Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL. If not set, the app will skip sending emails gracefully.

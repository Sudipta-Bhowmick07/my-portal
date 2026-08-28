# my-portal

Internal web portal. React 18 (Vite) frontend + Node.js/Express API +
MongoDB (Mongoose), JWT auth. Built following the project's KT documentation
(00–10) — see `/docs` if you copy those files in alongside this code.

## Quick start

**1. Install**
```bash
cd server && npm install
cd ../client && npm install
```

**2. Configure env**
```bash
cp server/.env.example server/.env      # then edit values
cp client/.env.local.example client/.env.local
```
Generate a dev `JWT_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**3. Database** — either a local MongoDB (`mongodb://127.0.0.1:27017/portal_dev`)
or an Atlas connection string in `MONGO_URI`.

**4. Seed data**
```bash
cd server && npm run seed
```
Seeds `admin@example.com` / `Password123!` (admin) and
`user@example.com` / `Password123!` (user).

**5. Run**
```bash
# terminal 1
cd server && npm run dev

# terminal 2
cd client && npm run dev
```
Open http://localhost:5173.

## Structure

See `server/src` (routes → controllers → models) and `client/src`
(pages / components / api / store / hooks). Full endpoint list in the
KT doc `05-API-Reference.md` if present, or `server/src/routes/`.

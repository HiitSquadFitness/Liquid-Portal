# Hiit Squad Portal — Fresh Build (V2)

Clean slate, double-checked for Vercel. No experimental typedRoutes. All linked routes exist.

## Quick Start
1) Create a Supabase project (free) → Settings → API → copy URL + anon key.
2) In Supabase **SQL Editor**, run `supabase/sql/schema.sql` (creates tables + RLS).
3) In Vercel → Project → **Settings → Environment Variables** add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4) Deploy with Vercel (import repo).

## Local Dev (optional)
```bash
npm i
npm run dev
# visit http://localhost:3000
```

## Make your account a Trainer
After you log in once (magic link), copy your auth UUID from Supabase (Auth → Users), then:
```sql
update profiles set role = 'trainer' where id = '<your-auth-user-uuid>';
insert into trainers (id, business_name) values ('<your-auth-user-uuid>', 'Hiit Squad Fitness');
```

## Notes
- Minimal, mobile-first UI, dark theme.
- Pages included: `/`, `/login`, `/dashboard`, `/clients`, `/clients/new`, `/clients/[id]`, `/program`, `/habits`.

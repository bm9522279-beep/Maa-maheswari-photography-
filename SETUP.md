# Maa Maheswari Photography — Supabase setup

1. Supabase → SQL Editor → New query → paste all of `setup.sql` → Run.
2. Supabase → Authentication → Users → Add user. Create your owner email + password.
3. In SQL Editor run:
   `insert into public.admins(user_id) select id from auth.users where email='YOUR-EMAIL@example.com' on conflict do nothing;`
4. For every new admin, create their user in Authentication → Users, then run the same SQL with their email.
5. Upload the website files to your GitHub Pages repository.

Project URL: https://yohmunklwhaiagezhyju.supabase.co

The Publishable key is already included in the browser files. Do NOT use a secret/service_role key in GitHub.

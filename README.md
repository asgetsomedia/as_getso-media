# AS GETSO MEDIA

Existing public Hausa/English site and styling remain in place. `admin.html` is a separate Supabase newsroom at `/admin.html`.

## Configure Supabase
1. Create a Supabase project; enable Email auth and disable public sign-ups. Configure allowed production and local origins in Auth URL Configuration.
2. In Authentication → Users, create the only admin user `harunasulaiman612@gmail.com`, set a strong password there, and confirm the email. No password is stored in this repository. `MR.GETSO` is the dashboard username label; Supabase Auth checks the provisioned email/password.
3. Run `supabase/schema.sql` in SQL Editor. Then run its commented bootstrap SQL separately, replacing `AUTH-USER-UUID` with the newly created Auth user's UUID. This project-owner action places the exact user on the admin allowlist.
4. Populate `supabase-config.js` with the project URL and anon/publishable key from Supabase Project Settings → API. These are public client values protected by RLS. Never put a `service_role` key in the browser or commit it.
5. Deploy the site root. The current public design remains untouched; the dashboard uses matching navy, gold and white colors.

The SQL enables RLS, restricts article mutation and draft reads to `is_admin()`, keeps image Storage private, and limits images to 5 MB and allowed image MIME types. Before production, test anonymous/non-admin denials and admin CRUD/uploads; configure MFA, recovery, rate limits and backups.

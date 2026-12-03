# AS GETSO MEDIA

Responsive Hausa/English news website, retaining the existing navy, gold and white public design. `index.html` remains the public site; `admin.html` is a separate Supabase-powered newsroom.

## Supabase setup
1. Create a Supabase project. Enable Email Auth, disable public sign-ups, and configure production/local origins under Auth URL Configuration.
2. In Authentication → Users, create the only admin account `harunasulaiman612@gmail.com` and set a strong unique password. Confirm the email. `MR.GETSO` is the dashboard login label; Supabase Auth validates the email/password. No password is stored here.
3. Run `supabase/schema.sql` in SQL Editor. Then run its commented bootstrap INSERT separately, replacing `AUTH-USER-UUID` with the exact Auth user's UUID. This out-of-band insert is the admin allowlist.
4. Copy `supabase-config.example.js` to `supabase-config.js` and set project URL and anon/publishable key. Configure hosting likewise. Do not commit project-specific credentials; never use the service-role key in the browser.
5. Deploy the site root and visit `/admin.html`. Without configuration, existing public website content remains unchanged.

## Security
- Supabase Auth validates credentials; username checking is presentation only.
- RLS is enabled for admin, category, article and Storage access. Public queries see only published stories and categories. Only the provisioned admin may read drafts or mutate content.
- The image bucket is private and limited to 5 MB and image MIME types. Writes are scoped to the admin's user-id folder. Signed image reads are permitted only when referenced by published stories.
- Article body is plain text in the UI, not rendered as HTML. No service-role key is used client-side.

## Local testing and review
Serve the root over HTTP (e.g. `python -m http.server 8000`) after creating the ignored local `supabase-config.js`. Test `/` and `/admin.html`.
Before production, verify anonymous and non-admin reads/writes are denied, admin CRUD and upload/replacement work, drafts remain private, and configure MFA, recovery, Auth rate limits, backups and production redirects. Changes are on `feature/secure-admin-dashboard`; review and test before merging into `main`.

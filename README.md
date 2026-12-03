# CodeWithGhost portfolio

React + Vite portfolio with a Supabase-powered admin area for editing site text, featured projects, project images, blog posts, and skills.

## Pages

- **Home** — introduction
- **About** — biography and skills
- **Work** — services and featured projects
- **Blog** — standalone writing page
- **Contact** — contact details and form

Each page has its own URL and build entry, so direct navigation and refreshes work on static hosting.

## Run locally

```sh
npm install
npm run dev
```

The public portfolio works with the bundled starter content before Supabase is configured.

## Configure the admin dashboard

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql). It creates the content table and public `portfolio-media` image bucket. If you already ran an earlier version, run the updated script again.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` using the project URL and publishable key from Supabase project settings. The app also accepts the legacy `VITE_SUPABASE_ANON_KEY` variable.
4. In Supabase Authentication, create your own email/password user. Disable public sign-ups if you do not want others creating accounts.
5. Grant your account the trusted admin role in the SQL Editor. Replace the email before running this statement:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'you@example.com';
   ```

6. Restart Vite after changing environment variables, then visit `/admin` and sign in.

Only a public anon or publishable key belongs in the Vite environment. Never put a Supabase service-role key in the browser or commit it to the repository. The table's row-level security policies allow public reads but restrict writes to signed-in users whose trusted `app_metadata.role` is `admin`; user-editable metadata is not used for authorization.

### Deploying with Vercel

The local `.env.local` file is ignored by Git and is not included in deployments. In Vercel, open **Project Settings → Environment Variables** and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for both Preview and Production. Redeploy after saving the variables; Vite embeds them at build time.

The admin can import public GitHub repository details by URL. Import uses GitHub's unauthenticated API, so it is subject to GitHub's public API rate limits. Review the imported fields and add a live demo URL if applicable before publishing.

Admins can upload JPG, PNG, WebP, GIF, or AVIF project images and blog cover images up to 5 MB. Uploaded images are publicly readable; uploads and deletion are limited by Storage policies to accounts with the trusted admin role.

## Checks

```sh
npm run lint
npm run build
```

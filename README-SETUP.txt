FRIDA'S EVENT SPACE — backend starter

1. Run supabase-setup.sql in Supabase SQL Editor.
2. Set these Production Environment Variables in Vercel:
   SUPABASE_URL = Supabase project URL (Config)
   SUPABASE_SERVICE_ROLE_KEY = Supabase secret/service-role key (Secret)
   ADMIN_PIN = a NEW private admin PIN (Secret)
   SESSION_SECRET = a random secret of at least 32 characters (Secret)
3. Never put service-role keys in HTML, GitHub, or chat.
4. Redeploy after configuration.
5. The backend uses /api/events and /api/admin/login and /api/admin/logout.
6. The existing SUPABASE_ANON_KEY is not used by this backend.
7. Test viewer and admin permissions before sharing the site.

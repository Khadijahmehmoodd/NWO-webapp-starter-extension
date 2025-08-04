// nextjs-supabase-extension/src/lib/supabase/client.ts
// Updated import: from '@supabase/auth-helpers-nextjs' to '@supabase/ssr'
import { createBrowserClient } from '@supabase/ssr'; //

export const supabaseClient = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
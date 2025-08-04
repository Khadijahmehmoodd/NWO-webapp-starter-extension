// src/lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const getSupabaseServerClient = async () => {
  const cookieStore = await cookies(); // cookies() returns a Promise
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value ?? null;
        },
        set() {
          // Optional: implement if needed
        },
        remove() {
          // Optional: implement if needed
        },
      },
    }
  );
};

export const getAuthenticatedUser = async () => {
  const supabase = await getSupabaseServerClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user || null;
};

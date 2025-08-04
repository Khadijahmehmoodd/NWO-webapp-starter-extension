'use server';

import { cookies } from 'next/headers';

export async function setSupabaseCookies(cookiesToSet: { name: string; value: string; options?: any }[]) {
  const cookieStore = await cookies(); 

  for (const { name, value, options } of cookiesToSet) {
    cookieStore.set(name, value, options);
  }
}

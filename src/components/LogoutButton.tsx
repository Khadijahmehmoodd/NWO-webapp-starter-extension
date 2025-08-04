// src/components/LogoutButton.tsx
'use client'; // This component runs in the browser.

import { supabaseClient } from '@/lib/supabase/client'; // Import the browser-side client
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      console.error('Error logging out:', error.message);
    } else {
      router.push('/login'); // Redirect to login page
      router.refresh(); // Refresh Server Components after logout
    }
  };

  return (
    <button
      onClick={handleLogout}
      style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px' }}
    >
      Logout
    </button>
  );
}

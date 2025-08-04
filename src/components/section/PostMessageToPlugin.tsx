'use client';

import { Session } from '@supabase/supabase-js';
import { useEffect } from 'react';

function PostMessageToPlugin({ session }: { session: Session | null }) {
  useEffect(() => {
    if (session) {
      window.postMessage(
        {
          type: 'outreach-token',
          ultimateToken: session.access_token,
          ultimateRefreshToken: session.refresh_token,
        },
        window.location.origin
      );

      window.addEventListener('message', (event) => {
        if (event.data.type === 'goai-token') {
          console.log('✅ Post Message Success:', event);
        } else {
          console.log('⚠️ Post Message Unknown:', event);
        }
      });
    } else {
      window.postMessage(
        {
          type: 'outreach-token',
          ultimateToken: '',
          ultimateRefreshToken: '',
        },
        window.location.origin
      );
    }
  }, [session]);

  return null;
}

export default PostMessageToPlugin;

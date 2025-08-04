    // src/components/AuthSyncProvider.tsx
    'use client';

    import { useEffect } from 'react';
    import { supabaseClient } from '@/lib/supabase/client'; // Your client-side Supabase instance

    // Declare chrome as a global variable to avoid TypeScript errors
    declare const chrome: any;

    export default function AuthSyncProvider({ children }: { children: React.ReactNode }) {
      useEffect(() => {
        // Listen for Supabase auth state changes in the web app
        const { data: { subscription } } = supabaseClient.auth.onAuthStateChange(async (event, session) => {
          console.log('Web app Auth State Changed:', event, session);

          // Check if the Chrome extension is available before sending a message
          if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
            try {
              // Send the current session status to the Chrome extension's background script
              await chrome.runtime.sendMessage({
                action: "webAppAuthStatusChanged", // A new action for web app initiated changes
                isAuthenticated: !!session,
                session: session // Pass the full session object
              });
              console.log('Auth status sent to extension.');
            } catch (error) {
              console.warn('Could not send message to Chrome extension (it might not be installed or active):', error);
            }
          }
        });

        // Cleanup subscription on component unmount
        return () => {
          subscription.unsubscribe();
        };
      }, []); // Empty dependency array means this effect runs once on mount

      return <>{children}</>; // Render children as usual
    }
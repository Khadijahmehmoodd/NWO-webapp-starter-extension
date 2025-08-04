    // app/layout.tsx
    import './globals.css';
    import { Inter } from 'next/font/google';
    import AuthSyncProvider from '@/components/AuthSyncProvider'; // Import the new component

    const inter = Inter({ subsets: ['latin'] });

    export const metadata = {
      title: 'Supabase Next.js App Router',
      description: 'Authentication and Leads Tracker with Supabase and Next.js App Router',
    };

    export default function RootLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang="en">
          <body className={inter.className}>
            {/* Wrap your children with AuthSyncProvider */}
            <AuthSyncProvider>
              {children}
            </AuthSyncProvider>
          </body>
        </html>
      );
    }
    
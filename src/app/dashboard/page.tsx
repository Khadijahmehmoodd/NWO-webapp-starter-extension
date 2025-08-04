// src/app/dashboard/page.tsx
import { getSupabaseServerClient, getAuthenticatedUser } from '@/lib/supabase/server';
import LogoutButton from '@/components/LogoutButton';
import LeadsManager from '@/components/LeadsManager';
import { redirect } from 'next/navigation';
import PostMessageToPlugin from '@/components/section/PostMessageToPlugin';

interface Lead {
  id: string;
  user_id: string;
  url: string;
  created_at: string;
}

export default async function DashboardPage() {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect('/login');
  }

  const supabase = await getSupabaseServerClient();

  const { data: leads, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leads:', error.message);
    return <p>Error loading leads: {error.message}</p>;
  }

  const initialLeads: Lead[] = leads || [];

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
        <h1 style={{ fontSize: '2em', color: '#333' }}>Dashboard</h1>
        <LogoutButton />
      </div>

      <PostMessageToPlugin session={session} />
      <LeadsManager initialLeads={initialLeads} />
    </div>
  );
}

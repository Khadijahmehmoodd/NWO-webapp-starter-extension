//nextjs-supabase-extension\src\app\dashboard\DashboardClient.tsx
'use client';

import LogoutButton from '@/components/LogoutButton';

interface Lead {
  id: string;
  user_id: string;
  url: string;
  created_at: string;
}

export default function DashboardClient({ leads }: { leads: Lead[] }) {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Your Dashboard Leads</h2>
        <LogoutButton />
      </div>

      {leads.length > 0 ? (
        <ul>
          {leads.map((lead) => (
            <li key={lead.id}>
              <a href={lead.url} target="_blank" rel="noopener noreferrer">{lead.url}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p>No leads saved yet. Start adding some!</p>
      )}
    </div>
  );
}


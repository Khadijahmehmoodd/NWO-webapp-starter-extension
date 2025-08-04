// nextjs-supabase-app-router/components/LeadsManager.tsx
'use client';

import { useState, useEffect } from 'react';
import { supabaseClient } from '@/lib/supabase/client'; // Use the client-side supabase instance
import { useRouter } from 'next/navigation';

interface Lead {
  id: string;
  user_id: string;
  url: string;
  created_at: string;
}

interface LeadsManagerProps {
  initialLeads: Lead[];
}

export default function LeadsManager({ initialLeads }: LeadsManagerProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Only update if initialLeads actually change (to avoid infinite loops)
    if (JSON.stringify(leads) !== JSON.stringify(initialLeads)) {
      setLeads(initialLeads);
    }
  }, [initialLeads, leads]); // Depend on both to prevent unnecessary re-renders

  const handleDeleteAllLeads = async () => {
    setLoading(true);
    setMessage('');
    const { data: { user } } = await supabaseClient.auth.getUser();

    if (!user) {
        setMessage('You must be logged in to delete leads.');
        setLoading(false);
        return;
    }

    const { error } = await supabaseClient
        .from('leads')
        .delete()
        .eq('user_id', user.id);

    if (error) {
        setMessage('Error deleting leads: ' + error.message);
    } else {
        setLeads([]);
        setMessage('All leads deleted successfully!');
        router.refresh(); // Refresh Server Components to re-fetch and confirm deletion
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 style={{ marginTop: '30px', marginBottom: '15px' }}>Your Saved Leads</h2>
      <p style={{ fontSize: '0.9em', color: '#666', marginBottom: '20px' }}>
        Leads are primarily added using the Chrome Extension.
      </p>

      <button onClick={handleDeleteAllLeads} disabled={loading} style={{ padding: '10px 15px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px' }}>
         {loading ? 'Deleting...' : 'DELETE ALL LEADS'}
      </button>
      {message && <p style={{ marginTop: '10px', color: message.includes('successfully') ? 'green' : 'red' }}>{message}</p>}


      {loading && leads.length === 0 && !message ? ( // Added !message to avoid showing loading if there's an error message
        <p style={{marginTop: '20px'}}>Loading leads...</p>
      ) : leads.length === 0 ? (
        <p style={{marginTop: '20px'}}>No leads saved yet. Use the Chrome Extension to add some!</p>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0, marginTop: '20px' }}>
          {leads.map((lead) => (
            <li key={lead.id} style={{ borderBottom: '1px dotted #eee', padding: '10px 0' }}>
              <a href={lead.url} target="_blank" rel="noopener noreferrer">
                {lead.url}
              </a>
              <p style={{ fontSize: '0.8em', color: '#666' }}>Saved on: {new Date(lead.created_at).toLocaleDateString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
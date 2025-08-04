// app/(auth)/signup/page.tsx
'use client'; // This is a Client Component

import { useState, FormEvent } from 'react';
import { supabaseClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { data, error } = await supabaseClient.auth.signUp({ email, password });

    if (error) {
      setMessage(error.message);
    } else if (data.user && !data.session) {
      setMessage('Please check your email to confirm your account!');
    } else {
      setMessage('Signed up successfully! Redirecting to dashboard...');
      router.refresh();
      router.push('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', backgroundColor: '#fff' }}>
      <h1>Sign Up</h1>
      <form onSubmit={handleSignUp}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <button type="submit" disabled={loading} style={{ padding: '10px 15px', marginRight: '10px', cursor: 'pointer' }}>
          {loading ? 'Loading...' : 'Sign Up'}
        </button>
        <button type="button" onClick={() => router.push('/login')} style={{ padding: '10px 15px', cursor: 'pointer' }}>
          Go to Login
        </button>
      </form>
      {message && <p style={{ marginTop: '20px', color: message.includes('successfully') || message.includes('check your email') ? 'green' : 'red' }}>{message}</p>}
    </div>
  );
}
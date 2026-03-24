'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const success = searchParams.get('success');

  return (
    <div style={{ padding: '120px 20px', textAlign: 'center' }} className="container">
      {success && (
        <div className="glass-card animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto var(--space-xl)', borderColor: 'var(--status-success)', background: 'rgba(16, 185, 129, 0.05)' }}>
          <h2 className="text-gold">Success!</h2>
          <p>{success}</p>
        </div>
      )}
      
      <h1 className="title">Your <span className="text-gold">Dashboard</span></h1>
      <p>Manage your upcoming beauty sessions and profile.</p>
      
      <div className="glass-card" style={{ marginTop: 'var(--space-xl)', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
         <p className="text-muted">Your appointment history will appear here.</p>
      </div>
      
      <div style={{ marginTop: 'var(--space-xl)' }}>
        <Link href="/booking" className="button button-primary">Book Another Session</Link>
      </div>
    </div>
  );
}

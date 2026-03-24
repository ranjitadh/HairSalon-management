'use client';

import styles from './Login.module.css';
import Link from 'next/link';
import { login } from '@/app/auth/actions';
import { useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const success = searchParams.get('success');

  return (
    <div className={styles.page}>
      <div className={`${styles.card} glass-card animate-fade-in`}>
        <h1 className={styles.title}>Welcome <span className="text-gold">Back</span></h1>
        <p className={styles.subtitle}>Enter your credentials to access your account</p>
        
        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>{success}</div>}
        
        <form className={styles.form} action={login}>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input type="email" name="email" placeholder="name@example.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Password</label>
            <input type="password" name="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="button button-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Login
          </button>
        </form>
        
        <p className={styles.foot}>
          Don't have an account? <Link href="/auth/register" className="text-gold">Register</Link>
        </p>
      </div>
    </div>
  );
}

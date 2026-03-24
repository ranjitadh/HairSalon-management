'use client';

import styles from '../login/Login.module.css';
import Link from 'next/link';
import { signup } from '@/app/auth/actions';
import { useSearchParams } from 'next/navigation';

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  return (
    <div className={styles.page}>
      <div className={`${styles.card} glass-card animate-fade-in`}>
        <h1 className={styles.title}>Create <span className="text-gold">Account</span></h1>
        <p className={styles.subtitle}>Join Luxe Beauty for a personalized experience</p>
        
        {error && <div className={styles.error}>{error}</div>}
        
        <form className={styles.form} action={signup}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input type="text" name="fullName" placeholder="Jane Doe" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input type="email" name="email" placeholder="name@example.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Password</label>
            <input type="password" name="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="button button-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Register
          </button>
        </form>
        
        <p className={styles.foot}>
          Already have an account? <Link href="/auth/login" className="text-gold">Login</Link>
        </p>
      </div>
    </div>
  );
}

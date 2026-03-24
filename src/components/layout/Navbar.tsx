import Link from "next/link";
import styles from "./Navbar.module.css";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/auth/actions";

export default async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Bali <span className={styles.accent}>Luxe</span>
        </Link>
        <div className={styles.links}>
          <Link href="/services">Services</Link>
          <Link href="/stylists">Stylists</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">About Us</Link>
        </div>
        <div className={styles.actions}>
          {user ? (
            <>
              <span className={styles.welcome}>Hi, {user.user_metadata.full_name || 'Gorgeous'}</span>
              <form action={logout}>
                <button type="submit" className={styles.login}>Logout</button>
              </form>
              <Link href="/dashboard" className="button button-primary">Account</Link>
            </>
          ) : (
            <>
              <Link href="/auth/login" className={styles.login}>Login</Link>
              <Link href="/booking" className="button button-primary">Book Now</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

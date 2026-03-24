import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h3>Bali <span className="text-gold">Luxe</span></h3>
            <p>Balinese traditions meet modern luxury artistry.</p>
          </div>
          <div className={styles.info}>
            <h4>Hours</h4>
            <p>Daily: 9 AM - 9 PM</p>
          </div>
          <div className={styles.contact}>
            <h4>Contact</h4>
            <p>Jalan Seminyak No. 101, Bali</p>
            <p>info@baliluxe.id</p>
            <p>+62-361-123456</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 Luxe Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

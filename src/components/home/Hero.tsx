import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.content}`}>
        <h1 className="animate-fade-in">Unlock Your <span className="text-gold">Inner Radiance</span></h1>
        <p className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          The ultimate destination for premium beauty services. From expert hair design 
          to rejuvenating skincare and artistry, we celebrate your unique beauty in a sanctuary of luxury.
        </p>
        <div className={styles.actions + " animate-fade-in"} style={{ animationDelay: "0.4s" }}>
          <Link href="/booking" className="button button-primary">Book an Appointment</Link>
          <Link href="/services" className="button button-outline">Our Beauty Services</Link>
        </div>
      </div>
    </section>
  );
}

import styles from "./ServicesSection.module.css";

const SERVICES = [
  { id: 1, name: "Bridal Hair & Makeup", price: 250, duration: 180, description: "Complete bridal transformation for your special day." },
  { id: 2, name: "HydraFacial Luxury", price: 150, duration: 60, description: "Deep cleansing and rejuvenation for glowing skin." },
  { id: 3, name: "Expert Gel Nails", price: 65, duration: 75, description: "Precision manicure with high-gloss, long-lasting finish." },
  { id: 4, name: "Lash Lift & Tint", price: 85, duration: 50, description: "Elevate your natural lashes with a dramatic, defined look." },
];

export default function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <h2 className={styles.title}>Our <span className="text-gold">Services</span></h2>
        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <div key={service.id} className="glass-card animate-fade-in">
              <h3 className={styles.serviceName}>{service.name}</h3>
              <p className={styles.description}>{service.description}</p>
              <div className={styles.meta}>
                <span className={styles.price}>${service.price}</span>
                <span className={styles.duration}>{service.duration} MIN</span>
              </div>
              <button className="button button-outline" style={{ marginTop: "1rem", width: "100%" }}>
                Book This Service
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

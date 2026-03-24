import styles from './About.module.css';

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <h1 className="animate-fade-in">Our <span className="text-gold">Story</span></h1>
          <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Founded in the heart of Seminyak, Bali, we believe that beauty is a journey of the soul. 
            Blending ancient Indonesian traditions with modern artistry, Bali Luxe provides a 
            sanctuary for rejuvenation and self-care.
          </p>
        </div>
      </section>

      <section className="section bg-secondary">
        <div className="container text-center">
            <h2 className="title">Balinese <span className="text-gold">Heritage</span></h2>
            <div className={styles.storyGrid}>
                <div className="glass-card animate-fade-in">
                    <h3>Ancient Rituals</h3>
                    <p>We use time-honored Balinese techniques passed down through generations, utilizing natural ingredients like coconut, hibiscus, and volcanic clay.</p>
                </div>
                <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <h3>Professional Artistry</h3>
                    <p>Our team consists of Master Estheticians and globally trained Makeup Artists, ensuring every treatment is a masterpiece of precision.</p>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}

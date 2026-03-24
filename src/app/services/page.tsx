import styles from './Services.module.css';

const CATEGORIES = [
  {
    name: "Traditional Spa",
    services: [
      { name: "Balinese Massage", price: 350, duration: 60, description: "Classic rhythmic massage using exotic oils." },
      { name: "Boreh Body Mask", price: 400, duration: 90, description: "Traditional spicy herbal mask to warm the body." },
      { name: "Mandi Lulur Ritual", price: 1200, duration: 150, description: "A royal Javanese exfoliating treatment." }
    ]
  },
  {
    name: "Hair & Face",
    services: [
      { name: "Traditional Cream Bath", price: 180, duration: 60, description: "Nutritional hair treatment with scalp massage." },
      { name: "Hijab Styling & Care", price: 150, duration: 45, description: "Modern styling with silk-care treatments." },
      { name: "HydraFacial Bali Bloom", price: 1500, duration: 75, description: "Deep hydration with tropical floral extracts." }
    ]
  },
  {
    name: "Nails & Beauty",
    services: [
      { name: "Batik Gel Nails", price: 250, duration: 90, description: "Precision manicure with hand-painted Batik patterns." },
      { name: "Gold Leaf Pedicure", price: 450, duration: 60, description: "Luxury treatment with real gold leaf details." }
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Menu of <span className="text-gold">Indulgence</span></h1>
        <p className={styles.subtitle}>All prices are in Indonesian Rupiah (K) and inclusive of tax.</p>
        
        {CATEGORIES.map((category) => (
          <div key={category.name} className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>{category.name}</h2>
            <div className={styles.grid}>
              {category.services.map((s) => (
                <div key={s.name} className="glass-card animate-fade-in">
                  <div className={styles.header}>
                    <h3>{s.name}</h3>
                    <span className="text-gold">{s.price}K</span>
                  </div>
                  <p className={styles.desc}>{s.description}</p>
                  <p className={styles.time}>{s.duration} MIN</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

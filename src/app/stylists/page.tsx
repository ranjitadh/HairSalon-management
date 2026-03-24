import styles from './Stylists.module.css';

const STYLISTS = [
  { name: "Putu Arya", specialty: "Master of Balinese Massage", experience: "15 Years", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop" },
  { name: "Desak Made", specialty: "Lead Makeup Artist & Hijab Stylist", experience: "10 Years", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" },
  { name: "Wayan Gede", specialty: "Senior Esthetician & Skin Care Expert", experience: "12 Years", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop" },
  { name: "Sari Pertiwi", specialty: "Batik Nail Art Artisan", experience: "7 Years", image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1760&auto=format&fit=crop" }
];

export default function StylistsPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Meet Our <span className="text-gold">Artisans</span></h1>
        <p className={styles.subtitle}>Globally trained, Balinese rooted. Meet the hands behind the magic.</p>
        
        <div className={styles.grid}>
          {STYLISTS.map((s) => (
            <div key={s.name} className="glass-card animate-fade-in text-center">
              <div className={styles.imgWrapper}>
                <img src={s.image} alt={s.name} className={styles.img} />
              </div>
              <h3 className={styles.name}>{s.name}</h3>
              <p className={styles.specialty}>{s.specialty}</p>
              <span className={styles.exp}>{s.experience} EXP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

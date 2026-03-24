import styles from "./StylistsSection.module.css";
import Image from "next/image";

const STYLISTS = [
  { id: 1, name: "Elena Rossi", specialty: "Master Esthetician", experience: "12 Years", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop" },
  { id: 2, name: "Amara Thorne", specialty: "Lead Makeup Artist", experience: "8 Years", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" },
  { id: 3, name: "Sophia Chen", specialty: "Senior Nail Artist", experience: "10 Years", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop" },
];

export default function StylistsSection() {
  return (
    <section className="section bg-secondary">
      <div className="container">
        <h2 className={styles.title}>Meet Our <span className="text-gold">Artisans</span></h2>
        <div className={styles.grid}>
          {STYLISTS.map((stylist) => (
            <div key={stylist.id} className={styles.card + " animate-fade-in"}>
              <div className={styles.imageWrapper}>
                 <img src={stylist.image} alt={stylist.name} className={styles.image} />
              </div>
              <div className={styles.content}>
                <h3 className={styles.name}>{stylist.name}</h3>
                <p className={styles.specialty}>{stylist.specialty}</p>
                <div className={styles.experience}>{stylist.experience} EXP</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

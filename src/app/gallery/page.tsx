import styles from './Gallery.module.css';

const IMAGES = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1787&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b8?q=80&w=1770&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1770&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1770&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?q=80&w=1770&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1760&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542841791-1925b02a2bcc?q=80&w=1770&auto=format&fit=crop"
];

export default function GalleryPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Visual <span className="text-gold">Gallery</span></h1>
        <p className={styles.subtitle}>Capturing the essence of Balinese beauty and modern artistry.</p>
        
        <div className={styles.grid}>
          {IMAGES.map((img, i) => (
            <div key={i} className={styles.imgWrapper + " animate-fade-in"} style={{ animationDelay: `${i * 0.1}s` }}>
              <img src={img} alt={`Gallery ${i}`} className={styles.img} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

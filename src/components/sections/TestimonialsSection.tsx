import styles from "./TestimonialsSection.module.css";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Ayesha Siddiqui",
    role: "Verified Buyer — 1 Liter Bottle",
    text: "Zaynoora Extra Virgin Olive Oil has an unmistakable fresh, peppery aroma you only get from real cold-pressed oil. We use it daily on salads and morning parathas.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 2,
    name: "Usman Tariq",
    role: "Health & Fitness Enthusiast",
    text: "Love the dark glass bottle packaging that protects freshness from sunlight. Pure quality with zero artificial additives — easily the finest organic olive oil I have ordered.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 3,
    name: "Hina Kamran",
    role: "Skincare & Wellness Customer",
    text: "I use Zaynoora olive oil and their cold-pressed sweet almond oil in my evening skincare routine. Super pure, gentle, and delivered quickly across Pakistan.",
    rating: 5,
    avatarUrl: "https://i.pravatar.cc/150?img=5"
  }
];

export default function TestimonialsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Happy Customers</span>
          <h2 className={styles.title}>What People Are Saying</h2>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className={styles.card}>
              <div className={styles.quoteIcon}>"</div>
              <div className={styles.stars}>
                {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
              </div>
              <p className={styles.text}>"{t.text}"</p>
              
              <div className={styles.authorWrapper}>
                <img src={t.avatarUrl} alt={t.name} className={styles.avatar} />
                <div className={styles.authorInfo}>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

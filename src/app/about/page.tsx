import styles from "./About.module.css";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | Zaynoora Olive",
  description: "Welcome to Zaynoora Olive, dedicated to 100% pure, first cold-pressed Extra Virgin Olive Oil and authentic organic wellness essentials.",
};

export default function AboutPage() {
  return (
    <>
      <div className={styles.headerImageContainer}>
        <Image 
          src="/images/olive-grove-bg.jpg" 
          alt="Zaynoora Olive Organic Groves" 
          fill 
          style={{ objectFit: "cover" }}
          priority
        />
        <div className={styles.headerImageOverlay}></div>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>About Us — Zaynoora Olive</h1>
          <p className={styles.heroText}>
            100% authentic, first cold-pressed Extra Virgin Olive Oil and natural organic essentials crafted for pure living.
          </p>
        </div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Organic Philosophy</h2>
          <p className={styles.sectionText}>
            At Zaynoora Olive, purity is not a marketing phrase — it is our promise. We bring you 100% authentic, unrefined, first cold-pressed Extra Virgin Olive Oil with naturally low acidity and rich antioxidant polyphenols.
            <br /><br />
            Every bottle is filled in dark, UV-protective glass so light never compromises the fresh aroma, golden-green color, or heart-healthy monounsaturated fats inside.
            <br /><br />
            From everyday kitchen rituals — crisp morning parathas, wholesome salads, roasted vegetables, and artisan bread dipping — to natural skincare hydration, Zaynoora delivers clean, chemical-free nourishment straight to your home.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What We Offer</h2>
          <p className={styles.sectionText}>
            Every Zaynoora bottle and organic pantry essential is carefully sourced and batch-checked for purity, aroma, and freshness.
          </p>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🫒</div>
              <h3 className={styles.cardTitle}>Extra Virgin Olive Oil</h3>
              <p className={styles.cardText}>First cold-pressed in 250 ml, 500 ml, and 1 Liter dark glass bottles.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🌿</div>
              <h3 className={styles.cardTitle}>Cold-Pressed Oils</h3>
              <p className={styles.cardText}>Unrefined Sweet Almond, Black Seed (Kalonji), and Golden Mustard oils.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🍯</div>
              <h3 className={styles.cardTitle}>Organic Pantry</h3>
              <p className={styles.cardText}>Raw wildflower &amp; Sidr honey harvested without heat processing.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🫧</div>
              <h3 className={styles.cardTitle}>Natural Skincare</h3>
              <p className={styles.cardText}>Botanical olive oil soaps and gentle moisturizing oils for daily glow.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>🛡️</div>
              <h3 className={styles.cardTitle}>UV-Protected Glass</h3>
              <p className={styles.cardText}>Dark glass packaging preserves nutrients, taste, and shelf freshness.</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Purity Promise</h2>
          <p className={styles.sectionText}>
            Your family&apos;s wellness is at the heart of everything we bottle. We are committed to:
          </p>
          <ul className={styles.promiseList}>
            <li className={styles.promiseItem}>
              <span className={styles.promiseIcon}>✔</span>
              100% pure, unrefined &amp; first cold-pressed extraction
            </li>
            <li className={styles.promiseItem}>
              <span className={styles.promiseIcon}>✔</span>
              Zero artificial preservatives, solvents, or blending
            </li>
            <li className={styles.promiseItem}>
              <span className={styles.promiseIcon}>✔</span>
              Dark glass bottling to protect natural polyphenols
            </li>
            <li className={styles.promiseItem}>
              <span className={styles.promiseIcon}>✔</span>
              Reliable nationwide doorstep delivery &amp; Cash on Delivery
            </li>
          </ul>
        </section>

        <div className={styles.footer}>
          <h2 className={styles.footerTitle}>Nourish Naturally Every Day</h2>
          <p className={styles.footerText}>
            Whether elevating your daily meals or embracing clean natural skincare, Zaynoora Olive brings pure Mediterranean-grade nourishment to your table.
          </p>
          <p className={styles.footerThanks}>Thank you for choosing Zaynoora Olive!</p>
        </div>
      </div>
    </div>
    </>
  );
}

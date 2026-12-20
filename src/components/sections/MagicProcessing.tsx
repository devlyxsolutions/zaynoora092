import Image from 'next/image';
import Link from 'next/link';
import styles from './MagicProcessing.module.css';

export default function MagicProcessing() {
  return (
    <section className={styles.section}>
      <div className={styles.bgWrapper}>
        <Image src="/images/olive-grove-bg.jpg" alt="Mediterranean Olive Grove" fill className={styles.bgImage} />
        <div className={styles.overlay}></div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.iconWrapper}>
            <svg className={styles.icon} fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z"/>
            </svg>
          </div>
          <span className={styles.subtitle}>First Cold-Pressed</span>
          <h2 className={styles.title}>Pure From Grove to Bottle</h2>
          <p className={styles.desc}>
            Every drop of Zaynoora Extra Virgin Olive Oil is mechanically cold-pressed without heat or chemicals 
            to lock in natural polyphenols, antioxidants, and authentic flavor — sealed in dark glass bottles.
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🫒</div>
              <span>Hand-Picked Olives</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>❄️</div>
              <span>Cold Extraction</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🌿</div>
              <span>100% Unrefined</span>
            </div>
          </div>
          <Link href="/about" className={styles.btnSolid}>Our Organic Story</Link>
        </div>
      </div>
    </section>
  );
}

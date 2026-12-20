import Link from "next/link";
import styles from "./Hero.module.css";
import Image from "next/image";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/images/olive-grove-bg.jpg"
        alt="Organic Mediterranean Olive Grove"
        fill
        priority
        className={styles.bgVideo}
      />
      <div className={styles.videoOverlay}></div>

      {/* Decorative Background Elements */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>

      <div className="container" style={{ position: "relative", zIndex: 20, width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div className={styles.splitLayout}>

          <div className={styles.heroLeft}>
            <span className={styles.badge}>🌿 100% Pure &amp; First Cold-Pressed</span>

            <h2 className={styles.title}>
              Pure <span className={styles.highlight}>Organic</span> Living, Bottled
            </h2>
            <p className={styles.subtitle}>
              Authentic Extra Virgin Olive Oil and natural cold-pressed essentials. <br />
              Rich in polyphenols, sealed in dark glass for kitchen, heart health &amp; skincare.
            </p>
            <div className={styles.btnGroup}>
              <Link href="/shop" className={styles.btnSolid}>
                Shop Organic
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "8px" }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
              <Link href="/shop?category=extra-virgin-olive-oil" className={styles.btnOutline}>
                Explore Olive Oil
              </Link>
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.imageContainer}>
              <div className={styles.imageBackdrop}></div>
              <div className={styles.floatingCakeWrapper}>
                <Image
                  src="/images/hero-olive-oil-zaynoora.jpg"
                  alt="Zaynoora Extra Virgin Olive Oil"
                  width={480}
                  height={480}
                  className={styles.mainImage}
                  priority
                  unoptimized
                />
              </div>
              <div className={`${styles.floatingBadge} ${styles.badge1}`}>
                <span className={styles.badgeEmoji}>🫒</span>
                <div className={styles.badgeText}>
                  <strong>First Cold Press</strong>
                  <span>Low Acidity &amp; Unrefined</span>
                </div>
              </div>
              <div className={`${styles.floatingBadge} ${styles.badge2}`}>
                <span className={styles.badgeEmoji}>✨</span>
                <div className={styles.badgeText}>
                  <strong>Dark Glass</strong>
                  <span>UV-Protected Freshness</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

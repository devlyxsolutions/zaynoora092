import styles from "./Contact.module.css";
import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Zaynoora Olive",
  description: "Get in touch with Zaynoora Olive for bulk organic orders, purity inquiries, or delivery support.",
};

export default function ContactPage() {
  return (
    <>
      <div className={styles.headerImageContainer}>
        <Image 
          src="/images/olive-grove-bg.jpg" 
          alt="Contact Zaynoora Olive" 
          fill 
          style={{ objectFit: "cover" }}
          priority
        />
        <div className={styles.headerImageOverlay}></div>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Get in Touch</h1>
          <p className={styles.heroText}>
            Have a question about our cold-pressed olive oil, wholesale inquiries, or your order? Fill out the form below or reach out directly.
          </p>
        </div>
      </div>

      <div className={styles.container}>

      <div className={styles.contentWrapper}>
        {/* Contact Information */}
        <section className={styles.infoSection}>
          <h2 className={styles.infoTitle}>Contact Information</h2>
          
          <div className={styles.infoCard}>
            <div className={styles.iconWrapper}>🌿</div>
            <div className={styles.infoContent}>
              <h3>Brand Name</h3>
              <p>ZAYNOORA OLIVE</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.iconWrapper}>📍</div>
            <div className={styles.infoContent}>
              <h3>Distribution Studio</h3>
              <p>Gulberg III<br />Lahore, Punjab<br />Pakistan</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.iconWrapper}>🌐</div>
            <div className={styles.infoContent}>
              <h3>Official Store</h3>
              <p><a href="https://zaynoora.store" target="_blank" rel="noopener noreferrer">zaynoora.store</a></p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.iconWrapper}>✉️</div>
            <div className={styles.infoContent}>
              <h3>Email Address</h3>
              <p><a href="mailto:support@zaynoora.store">support@zaynoora.store</a></p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className={styles.formSection}>
          <h2 className={styles.formTitle}>Send a Message</h2>
          <p className={styles.formDesc}>We will get back to you as soon as possible.</p>
          
          <ContactForm />
        </section>
      </div>

      {/* Map Section */}
      <div className={styles.mapSection}>
        <iframe 
          src="https://www.google.com/maps?q=Gulberg+III,+Lahore,+Pakistan&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Zaynoora Olive Location"
        ></iframe>
      </div>
    </div>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export interface SocialLinksConfig {
  facebookUrl: string | null;
  instagramUrl: string | null;
  twitterUrl: string | null;
  youtubeUrl: string | null;
  tiktokUrl: string | null;
  linkedinUrl: string | null;
  pinterestUrl: string | null;
  whatsappUrl: string | null;
}

const DEFAULT_SOCIALS: SocialLinksConfig = {
  facebookUrl: null,
  instagramUrl: null,
  twitterUrl: null,
  youtubeUrl: null,
  tiktokUrl: null,
  linkedinUrl: null,
  pinterestUrl: null,
  whatsappUrl: null,
};

function renderSocialIcon(key: keyof SocialLinksConfig) {
  switch (key) {
    case "instagramUrl":
      return (
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebookUrl":
      return (
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "twitterUrl":
      return (
        <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtubeUrl":
      return (
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
    case "tiktokUrl":
      return (
        <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
        </svg>
      );
    case "linkedinUrl":
      return (
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "pinterestUrl":
      return (
        <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.19-.77 1.21-5.13 1.21-5.13s-.31-.62-.31-1.54c0-1.44.84-2.52 1.88-2.52.89 0 1.32.67 1.32 1.47 0 .89-.57 2.23-.87 3.47-.25 1.04.52 1.88 1.54 1.88 1.85 0 3.27-1.95 3.27-4.76 0-2.49-1.79-4.23-4.34-4.23-2.96 0-4.7 2.22-4.7 4.51 0 .89.34 1.85.77 2.37.09.1.1.19.07.3-.08.31-.25 1.04-.29 1.18-.04.19-.15.23-.35.14-1.3-.6-2.11-2.5-2.11-4.02 0-3.27 2.38-6.28 6.86-6.28 3.6 0 6.4 2.57 6.4 6 0 3.58-2.26 6.46-5.39 6.46-1.05 0-2.04-.55-2.38-1.2l-.65 2.47c-.23.9-.87 2.03-1.29 2.72.97.3 2 .46 3.07.46 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
        </svg>
      );
    case "whatsappUrl":
      return (
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
  }
}

const SOCIAL_META: { key: keyof SocialLinksConfig; label: string }[] = [
  { key: "instagramUrl", label: "Instagram" },
  { key: "facebookUrl", label: "Facebook" },
  { key: "twitterUrl", label: "X (Twitter)" },
  { key: "youtubeUrl", label: "YouTube" },
  { key: "tiktokUrl", label: "TikTok" },
  { key: "linkedinUrl", label: "LinkedIn" },
  { key: "pinterestUrl", label: "Pinterest" },
  { key: "whatsappUrl", label: "WhatsApp" },
];

export default function Footer({ socials = DEFAULT_SOCIALS }: { socials?: SocialLinksConfig }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const activeSocials = SOCIAL_META.filter((item) => Boolean(socials[item.key]));

  return (
    <footer className={styles.footer}>
      <div className={styles.glowOrb} aria-hidden="true" />

      <div className={styles.container}>
        {/* Purity & Trust Strip */}
        <div className={styles.trustBar}>
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>🌿</span>
            <div>
              <strong>100% Pure &amp; Unrefined</strong>
              <span>First Cold-Pressed Extraction</span>
            </div>
          </div>
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>🍾</span>
            <div>
              <strong>Dark UV Glass Bottles</strong>
              <span>Locks in Polyphenols &amp; Aroma</span>
            </div>
          </div>
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>🚚</span>
            <div>
              <strong>Nationwide Delivery</strong>
              <span>Cash on Delivery &amp; Store Pickup</span>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brand}>
            <Link href="/" className={styles.brandHeader}>
              <div className={styles.logoCircle}>
                <Image
                  src="/logo.png"
                  alt="Zaynoora Olive"
                  width={46}
                  height={46}
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div>
                <h2 className={styles.logoTitle}>Zaynoora Olive</h2>
                <span className={styles.logoTag}>Pure Organic Essentials</span>
              </div>
            </Link>

            <p className={styles.brandDesc}>
              100% pure, first cold-pressed Extra Virgin Olive Oil and curated botanical wellness
              essentials. Bottled in dark UV-protective glass for everyday kitchen and skincare rituals.
            </p>

            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <span>📍</span>
                <span>Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className={styles.contactItem}>
                <span>✉️</span>
                <a href="mailto:support@zaynoora.store" className={styles.contactLink}>
                  support@zaynoora.store
                </a>
              </div>
            </div>

            <div className={styles.socials}>
              {activeSocials.length > 0 ? (
                activeSocials.map((item) => (
                  <a
                    key={item.key}
                    href={socials[item.key] as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label={item.label}
                    title={item.label}
                  >
                    {renderSocialIcon(item.key)}
                  </a>
                ))
              ) : (
                <>
                  <a
                    href="https://zaynoora.store"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label="Zaynoora Official Store"
                    title="Official Store"
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </a>
                  <Link
                    href="/contact"
                    className={styles.socialIcon}
                    aria-label="Message Zaynoora Olive"
                    title="Contact Us"
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Shop Column */}
          <div className={styles.column}>
            <h3 className={styles.colHeading}>Collection</h3>
            <ul className={styles.links}>
              <li>
                <Link href="/shop" className={styles.link}>All Organic Products</Link>
              </li>
              <li>
                <Link href="/shop?category=extra-virgin-olive-oil" className={styles.link}>
                  Extra Virgin Olive Oil
                </Link>
              </li>
              <li>
                <Link href="/shop?category=cold-pressed-oils" className={styles.link}>
                  Cold-Pressed Oils
                </Link>
              </li>
              <li>
                <Link href="/shop?category=organic-honey-pantry" className={styles.link}>
                  Organic Honey &amp; Pantry
                </Link>
              </li>
              <li>
                <Link href="/shop?category=natural-skincare" className={styles.link}>
                  Natural Skincare
                </Link>
              </li>
              <li>
                <Link href="/shop?category=gift-bundles" className={styles.link}>
                  Gift &amp; Value Bundles
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className={styles.column}>
            <h3 className={styles.colHeading}>Explore</h3>
            <ul className={styles.links}>
              <li>
                <Link href="/" className={styles.link}>Home</Link>
              </li>
              <li>
                <Link href="/about" className={styles.link}>Our Story</Link>
              </li>
              <li>
                <Link href="/news" className={styles.link}>Latest News</Link>
              </li>
              <li>
                <Link href="/events" className={styles.link}>Events Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>Contact &amp; Wholesale</Link>
              </li>
              <li>
                <Link href="/checkout" className={styles.link}>Cart &amp; Checkout</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className={styles.column}>
            <h3 className={styles.colHeading}>Join Our Harvest</h3>
            <div className={styles.newsletter}>
              <p>
                Receive fresh batch updates, seasonal harvest offers, and pure wellness tips straight to your inbox.
              </p>

              {subscribed ? (
                <div className={styles.subscribedBox}>
                  <span>✓</span>
                  <p>Thank you! You&apos;re subscribed to Zaynoora Olive updates.</p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className={styles.input}
                    required
                  />
                  <button type="submit" className={styles.submitBtn} aria-label="Subscribe">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </form>
              )}

              <div className={styles.paymentBadges}>
                <span className={styles.paymentPill}>💵 Cash on Delivery</span>
                <span className={styles.paymentPill}>🏬 Store Pickup</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Zaynoora Olive. Pure Cold-Pressed Organic Living.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/about" className={styles.legalLink}>Quality Promise</Link>
            <Link href="/events" className={styles.legalLink}>Events</Link>
            <Link href="/news" className={styles.legalLink}>News</Link>
            <Link href="/contact" className={styles.legalLink}>Customer Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

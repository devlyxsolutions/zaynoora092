import Link from "next/link";
import { prisma } from "@/lib/db";
import styles from "./BlogSection.module.css";

export default async function BlogSection() {
  // Fetch up to 3 published blog posts
  let posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  // Fallback dummy posts for UI preview if DB is empty
  if (posts.length === 0) {
    posts = [
      {
        id: "1",
        title: "Why First Cold-Pressed Extra Virgin Olive Oil Matters",
        slug: "first-cold-pressed-olive-oil",
        excerpt: "Learn how cold extraction preserves polyphenols, antioxidants, and heart-healthy monounsaturated fats.",
        coverImage: "/images/hero-olive-oil.jpg",
        publishedAt: new Date(),
        createdAt: new Date(),
        content: "",
        isPublished: true,
        authorId: "dummy",
        categoryId: null,
        metaTitle: null,
        metaDescription: null,
        canonicalUrl: null,
        updatedAt: new Date()
      },
      {
        id: "2",
        title: "5 Daily Uses of Zaynoora Olive Oil: Kitchen to Skincare",
        slug: "daily-uses-olive-oil",
        excerpt: "From healthy breakfast parathas and salad dressings to natural skin hydration — discover versatile organic rituals.",
        coverImage: "/images/botanical-oils.jpg",
        publishedAt: new Date(),
        createdAt: new Date(),
        content: "",
        isPublished: true,
        authorId: "dummy",
        categoryId: null,
        metaTitle: null,
        metaDescription: null,
        canonicalUrl: null,
        updatedAt: new Date()
      },
      {
        id: "3",
        title: "Why Dark Glass Bottles Protect Pure Olive Oil Quality",
        slug: "dark-glass-freshness",
        excerpt: "Sunlight degrades delicate nutrients in pure olive oil. See how UV-protective glass keeps every drop fresh.",
        coverImage: "/images/organic-wellness-set.jpg",
        publishedAt: new Date(),
        createdAt: new Date(),
        content: "",
        isPublished: true,
        authorId: "dummy",
        categoryId: null,
        metaTitle: null,
        metaDescription: null,
        canonicalUrl: null,
        updatedAt: new Date()
      }
    ];
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <span className={styles.subtitle}>Latest News</span>
            <h2 className={styles.title}>News &amp; Organic Updates</h2>
          </div>
          <Link href="/news" className={styles.viewAll}>
            View More <span className={styles.arrow}>→</span>
          </Link>
        </div>

        <div className={styles.grid}>
          {posts.map((post) => (
            <Link key={post.id} href={`/news/${post.slug}`} className={styles.card}>
              <div className={styles.imageWrapper}>
                {post.coverImage ? (
                  <img src={post.coverImage} alt={post.title} className={styles.image} />
                ) : (
                  <div className={styles.placeholder}>📝</div>
                )}
                <div className={styles.imageOverlay}></div>
                <span className={styles.dateBadge}>
                  {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className={styles.content}>
                <h3 className={styles.postTitle}>{post.title}</h3>
                <p className={styles.excerpt}>{post.excerpt || post.content.replace(/<[^>]*>?/gm, '').substring(0, 100)}...</p>
                <span className={styles.readMore}>Read More</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

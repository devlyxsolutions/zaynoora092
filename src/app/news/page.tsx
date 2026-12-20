import { prisma } from '@/lib/db';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import styles from '../blog/Blog.module.css';

export const metadata: Metadata = {
  title: 'Latest News & Updates | Zaynoora Olive',
  description: 'Read the latest news, harvest updates, cold-pressed olive oil guides, and organic living stories from Zaynoora Olive.',
};

export default async function NewsListingPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <>
      <div className={styles.headerImageContainer}>
        <Image
          src="/images/olive-grove-bg.jpg"
          alt="Zaynoora Olive News"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        <div className={styles.headerImageOverlay}></div>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Latest News</h1>
          <p className={styles.heroText}>
            Discover harvest announcements, cold-pressed olive oil benefits, and pure organic wellness news from Zaynoora Olive.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          {posts.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666', padding: '3rem 0' }}>
              No news articles published yet. Check back soon!
            </p>
          ) : (
            <div className={styles.grid}>
              {posts.map((post) => (
                <article key={post.id} className={styles.card}>
                  <div className={styles.cardImageWrapper}>
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.coverImage} alt={post.title} className={styles.cardImage} />
                    ) : (
                      <div className={styles.noImage}>No Image</div>
                    )}
                  </div>
                  <div className={styles.cardContent}>
                    <h2 className={styles.cardTitle}>
                      <Link href={`/news/${post.slug}`} className={styles.cardLink}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className={styles.cardExcerpt}>
                      {post.metaDescription || post.excerpt || 'Click to read more...'}
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>
                        {post.publishedAt?.toLocaleDateString()}
                      </span>
                      <Link href={`/news/${post.slug}`} className={styles.readMore}>
                        Read More &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

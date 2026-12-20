import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import 'react-quill-new/dist/quill.snow.css';
import styles from '../../blog/Blog.module.css';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const decodedSlug = decodeURIComponent(params.slug);
  const post = await prisma.blogPost.findUnique({
    where: { slug: decodedSlug },
  });

  if (!post) {
    return { title: 'News Article Not Found' };
  }

  return {
    title: post.metaTitle || `${post.title} | Zaynoora Olive News`,
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: post.canonicalUrl || `/news/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt || undefined,
      type: 'article',
      publishedTime: post.publishedAt?.toISOString(),
      authors: ['Zaynoora Olive'],
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}

export default async function NewsArticlePage(props: Props) {
  const params = await props.params;
  const decodedSlug = decodeURIComponent(params.slug);
  const post = await prisma.blogPost.findUnique({
    where: { slug: decodedSlug },
    include: { author: true },
  });

  if (!post || !post.isPublished) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.metaDescription,
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    image: post.coverImage ? [post.coverImage] : undefined,
  };

  return (
    <article className={styles.postContainer}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.postHeader}>
        <Link href="/news" className={styles.postBackLink}>
          &larr; Back to all news
        </Link>

        <h1 className={styles.postTitle}>{post.title}</h1>
        <div className={styles.postMeta}>
          By {post.author.name} &bull; {post.publishedAt?.toLocaleDateString()}
        </div>
      </div>

      {post.coverImage && (
        <div className={styles.postImageContainer}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={post.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      )}

      <div className={styles.postContent}>
        <div
          className="ql-editor"
          style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#333', padding: 0 }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
}

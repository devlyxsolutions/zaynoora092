import NewsEditForm from './NewsEditForm';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { id },
  });

  if (!post) {
    notFound();
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/dashboard/news" style={{ color: '#555', textDecoration: 'none' }}>&larr; Back to News</Link>
        <h1 style={{ marginTop: '1rem' }}>Edit News Article</h1>
      </div>

      <NewsEditForm post={post} />
    </div>
  );
}

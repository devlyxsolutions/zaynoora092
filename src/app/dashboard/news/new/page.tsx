import NewsForm from './NewsForm';
import Link from 'next/link';

export default function NewNewsPage() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/dashboard/news" style={{ color: '#555', textDecoration: 'none' }}>&larr; Back to News</Link>
        <h1 style={{ marginTop: '1rem' }}>Create News Article</h1>
      </div>

      <NewsForm />
    </div>
  );
}

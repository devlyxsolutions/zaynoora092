import { redirect } from 'next/navigation';

export default async function LegacyBlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  redirect(`/news/${encodeURIComponent(slug)}`);
}

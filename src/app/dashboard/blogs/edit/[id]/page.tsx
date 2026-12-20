import { redirect } from 'next/navigation';

export default async function LegacyAdminEditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/dashboard/news/edit/${id}`);
}

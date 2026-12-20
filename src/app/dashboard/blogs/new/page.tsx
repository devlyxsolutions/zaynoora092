import { redirect } from 'next/navigation';

export default function LegacyAdminNewBlogPage() {
  redirect('/dashboard/news/new');
}

import { redirect } from 'next/navigation';

export default function LegacyBlogListingPage() {
  redirect('/news');
}

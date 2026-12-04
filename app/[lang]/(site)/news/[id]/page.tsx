import { notFound } from 'next/navigation';
import NewsArticle from '@/views/NewsArticle';
import { news, newsWithArticle } from '@/content/news';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/i18n/config';

/**
 * News articles are pre-rendered from src content today. When a CMS/API
 * arrives, fetch here (server-side) and add `export const revalidate = 300`.
 */
export const dynamicParams = false;
export function generateStaticParams() {
  return news.filter((n) => newsWithArticle.has(n.id)).map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/news/[id]'>) {
  const { lang, id } = await params;
  const item = news.find((n) => n.id === id);
  return pageMetadata(lang as Locale, `/news/${id}`, item?.title);
}

export default async function Page({ params }: PageProps<'/[lang]/news/[id]'>) {
  const { id } = await params;
  if (!newsWithArticle.has(id)) notFound();
  return <NewsArticle id={id} />;
}

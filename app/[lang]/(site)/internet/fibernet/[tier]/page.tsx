import { notFound } from 'next/navigation';
import TierPage from '@/views/TierPage';
import { fibernetTiers, getTier } from '@/content/catalog';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/i18n/config';

/** Pre-render every FiberNet tier; unknown slugs are a real 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return fibernetTiers.map((t) => ({ tier: t.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[lang]/internet/fibernet/[tier]'>) {
  const { lang, tier: slug } = await params;
  const tier = getTier(slug);
  return pageMetadata(lang as Locale, `/internet/fibernet/${slug}`, tier ? { ar: `فايبر نت ${tier.name}`, en: `FiberNet ${tier.name}` } : undefined);
}

export default async function Page({ params }: PageProps<'/[lang]/internet/fibernet/[tier]'>) {
  const { tier } = await params;
  if (!getTier(tier)) notFound();
  return <TierPage slug={tier} />;
}

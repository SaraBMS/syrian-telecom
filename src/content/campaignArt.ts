import { campaignSlides, type CampaignSlide } from './campaign';

/*
 * Resolves each campaign slide to its generated artwork.
 * URL-only globs: the build emits the files and hands back hashed paths, but
 * nothing is downloaded until the hero reel asks for a slide.
 * The original files are served untouched (no re-compression or resizing),
 * because the artwork is already smaller than the screens it fills.
 * A slide whose artwork is not in the project is skipped.
 */
const originals = import.meta.glob(['../assets/slideimg*.{jpg,jpeg,png,webp}', '../assets/logo-bigger.{jpg,jpeg,png,webp}'], { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export type CampaignArt = { src: string; srcSet?: string };
export type ReelSlide = CampaignSlide & { art: CampaignArt };

function artFor(stem: string): CampaignArt | null {
  const find = (rec: Record<string, string>, re: RegExp) => Object.entries(rec).find(([k]) => re.test(k))?.[1];
  const original = find(originals, new RegExp(`/${stem}\\.(jpe?g|png|webp)$`, 'i'));
  return original ? { src: original } : null;
}

export const reelSlides: ReelSlide[] = campaignSlides.flatMap((s) => {
  const art = artFor(s.image);
  return art ? [{ ...s, art }] : [];
});

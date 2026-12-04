import { campaignSlides, type CampaignSlide } from './campaign';

import logoBigger from '../assets/logo-bigger.jpg';
import slideimg1 from '../assets/slideimg1.jpg';
import slideimg2 from '../assets/slideimg2.jpg';
import slideimg3 from '../assets/slideimg3.jpg';
import slideimg4 from '../assets/slideimg4.jpg';

/*
 * Resolves each campaign slide to its artwork. The build emits each file with a
 * hashed URL; nothing is downloaded until the hero reel asks for a slide.
 * The originals are served untouched, as the artwork is already smaller than
 * the screens it fills. A slide whose artwork is not listed here is skipped.
 */
const originals: Record<string, string> = {
  'logo-bigger': logoBigger.src,
  slideimg1: slideimg1.src,
  slideimg2: slideimg2.src,
  slideimg3: slideimg3.src,
  slideimg4: slideimg4.src,
};

export type CampaignArt = { src: string; srcSet?: string };
export type ReelSlide = CampaignSlide & { art: CampaignArt };

function artFor(stem: string): CampaignArt | null {
  const src = originals[stem];
  return src ? { src } : null;
}

export const reelSlides: ReelSlide[] = campaignSlides.flatMap((s) => {
  const art = artFor(s.image);
  return art ? [{ ...s, art }] : [];
});

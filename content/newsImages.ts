import type { NewsImage } from './news';
import paymentsImg from '../assets/web/news/slideimg1.webp';
import networkImg from '../assets/web/news/slideimg2.webp';
import fibreImg from '../assets/web/news/slideimg3.webp';
import shieldImg from '../assets/web/news/slideimg4.webp';
import phoneImg from '../assets/web/news/mobile.webp';
import homeImg from '../assets/web/news/home.webp';
import cityImg from '../assets/web/news/city.webp';

/** Syrian Telecom's own images, used for news cards and article pages. */
export const newsImages: Record<NewsImage, string> = {
  payments: paymentsImg.src,
  network: networkImg.src,
  fibre: fibreImg.src,
  shield: shieldImg.src,
  phone: phoneImg.src,
  home: homeImg.src,
  city: cityImg.src,
};

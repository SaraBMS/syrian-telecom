'use client';

import { useTr } from '@/i18n/locale';
import { ButtonLink, JourneyLine } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { useScrollProgress, useReveal } from '@/motion/hooks';
import { contact } from '@/content/site';

export function Campaign() {
  const tr = useTr();
  const reveal = useReveal<HTMLElement>(0.4);
  return (
    <section ref={reveal} className="hm-sec camp" aria-labelledby="camp-title">
      <div className="wrap">
        <div className="camp__card reveal-up">
          <span className="camp__icon" aria-hidden="true">
            <Icon name="shield" size={30} />
          </span>
          <div className="camp__copy">
            <h2 id="camp-title" className="camp__title">
              {tr({ ar: 'معاً نحميها', en: 'Together we protect it' })}
            </h2>
            <p>
              {tr({
                ar: 'شبكة الاتصالات ملك للجميع. إن لاحظت تعدياً على الشبكة أو محاولة احتيال باسم السورية للاتصالات، أبلغنا على 199.',
                en: 'The telecom network belongs to everyone. If you notice tampering with the network, or fraud using Syrian Telecom’s name, tell us on 199.',
              })}
            </p>
          </div>
          <a className="btn btn--ghost" href={`tel:${contact.hotline}`}>
            <Icon name="phone" size={18} />
            <span>
              {tr({ ar: 'أبلغ على', en: 'Report on' })} <span className="num">{contact.hotline}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 8. Finale */
export function Finale() {
  const tr = useTr();
  const reveal = useReveal<HTMLDivElement>(0.25);
  const glow = useScrollProgress<HTMLElement>('view', undefined, true);
  return (
    <section ref={glow} className="fin" data-tone="dark" aria-labelledby="fin-title">
      <span className="fin__globe" aria-hidden="true" />
      <div ref={reveal} className="wrap fin__inner">
        <div className="fin__head">
          <h2 id="fin-title" className="hm-title reveal-up">
            {tr({ ar: 'معاً من أجل', en: 'Together for a' })}
            <br />
            {tr({ ar: 'سورية أكثر اتصالاً', en: 'More Connected Syria' })}
          </h2>
          <p className="hm-lede reveal-up" style={{ ['--i' as string]: 1 }}>
            {tr({ ar: 'خطوتك الأولى: تحقق مما يصل إلى بيتك.', en: 'Your first step: see what reaches your home.' })}
          </p>
          <div className="hm-actions reveal-up" style={{ ['--i' as string]: 2 }}>
            <ButtonLink to="/availability" arrow>
              {tr({ ar: 'ابدأ الآن', en: 'Get started' })}
            </ButtonLink>
            <a className="btn btn--on-dark" href={`tel:${contact.hotline}`}>
              <Icon name="phone" size={18} />
              <span>
                {tr({ ar: 'اتصل بـ', en: 'Call' })} <span className="num">{contact.hotline}</span>
              </span>
            </a>
          </div>
        </div>
        <div className="fin__journey reveal-up" style={{ ['--i' as string]: 3 }}>
          <JourneyLine
            tone="dark"
            layout="row"
            steps={[
              { title: { ar: 'تحقق من التوفر', en: 'Check availability' }, body: { ar: 'برقم هاتفك الثابت أو بمنطقتك.', en: 'With your landline number or your area.' } },
              { title: { ar: 'اختر باقتك', en: 'Choose a package' }, body: { ar: 'قارن ما هو متاح لك.', en: 'Compare what’s available to you.' } },
              { title: { ar: 'قدّم طلبك', en: 'Apply' }, body: { ar: 'في مركز خدمة الزبائن أو عبر 199.', en: 'At a service centre or by calling 199.' } },
              { title: { ar: 'التركيب والتفعيل', en: 'Installation and activation' }, body: { ar: 'احتفظ برقم طلبك لمتابعته.', en: 'Keep your request number to follow it up.' } },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

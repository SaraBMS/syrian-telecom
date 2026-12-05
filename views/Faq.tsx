'use client';

import type { ReactNode } from 'react';
import { useTr, type T } from '../i18n/locale';
import { PageHero, MoreLink } from '../components/ui';
import { NumberCard } from '../components/kit';
import { contact } from '../content/site';
import { supportLine } from '../content/official';
import { Icon } from '../components/Icon';
import './pages.css';
import './Service.css';

type QA = { q: T; a: T; link?: { to: string; label: T } };

/**
 * Only questions that can be answered from confirmed facts or from what this site
 * does. The current site's FAQ text was not provided (see CONTENT_GAPS.md).
 */
const groups: { title: T; items: QA[] }[] = [
  {
    title: { ar: 'الإنترنت', en: 'Internet' },
    items: [
      {
        q: { ar: 'كيف أعرف إن كانت فايبر نت متاحة في بيتي؟', en: 'How do I know if FiberNet is available at home?' },
        a: {
          ar: 'استخدم صفحة التحقق من التوفر برقم هاتفك الثابت أو بمنطقتك. ستعرض لك الخدمات المتاحة، والبديل الأقرب إن لم تكن فايبر نت متاحة.',
          en: 'Use the availability page with your landline number or your area. It shows what you can get, and the closest alternative if FiberNet isn’t there yet.',
        },
        link: { to: '/availability', label: { ar: 'تحقق من التوفر', en: 'Check availability' } },
      },
      {
        q: { ar: 'ما الفرق بين باقات فايبر نت؟', en: 'What’s the difference between the FiberNet packages?' },
        a: {
          ar: 'هناك أربع باقات: Lite وVIP وVIP+ وPremium، وتصل Premium إلى 100 ميغابت/ثا. تختلف الباقات بالسرعة وبعدد الأجهزة ونوع الاستخدام الذي تناسبه.',
          en: 'There are four: Lite, VIP, VIP+ and Premium, with Premium reaching up to 100 Mbps. They differ in speed and in how many devices and what kind of use they suit.',
        },
        link: { to: '/internet/compare', label: { ar: 'قارن الباقات', en: 'Compare packages' } },
      },
      {
        q: { ar: 'ما هو تراسل؟', en: 'What is Tarassul?' },
        a: {
          ar: 'تراسل هي خدمة إنترنت ADSL تعمل عبر خط هاتفك الثابت، وتحتاج إلى بوابة شاغرة في المقسم الذي يخدم خطك.',
          en: 'Tarassul is ADSL internet that runs over your landline. It needs a free port at the exchange that serves your line.',
        },
        link: { to: '/e-services/tarassul-ports', label: { ar: 'تحقق من توفر بوابة', en: 'Check for a port' } },
      },
    ],
  },
  {
    title: { ar: 'الفواتير', en: 'Bills' },
    items: [
      {
        q: { ar: 'كيف أعرف قيمة فاتورتي؟', en: 'How do I find out what I owe?' },
        a: {
          ar: 'أدخل رقم هاتفك الثابت في صفحة الاستعلام عن الفاتورة، أو اتصل على 199.',
          en: 'Enter your landline number on the bill inquiry page, or call 199.',
        },
        link: { to: '/e-services/bill', label: { ar: 'استعلم عن فاتورتك', en: 'Check your bill' } },
      },
      {
        q: { ar: 'متى تصدر الفواتير؟', en: 'When are bills issued?' },
        a: {
          ar: 'تنشر الشركة مواعيد إصدار الفواتير ضمن إعلاناتها.',
          en: 'The company publishes bill issue dates in its announcements.',
        },
        link: { to: '/news', label: { ar: 'الإعلانات', en: 'Announcements' } },
      },
    ],
  },
  {
    title: { ar: 'الأعطال والشكاوى', en: 'Faults and complaints' },
    items: [
      {
        q: { ar: 'كيف أبلّغ عن عطل أو أقدّم شكوى؟', en: 'How do I report a fault or complain?' },
        a: {
          ar: 'املأ نموذج البلاغ واختر نوعه والخدمة المعنية. عند الإرسال تحصل على رقم مرجعي. يمكنك أيضاً الاتصال على 199.',
          en: 'Fill in the report form, choosing its type and the service. When it’s sent you get a reference number. You can also call 199.',
        },
        link: { to: '/support/complaint', label: { ar: 'بلّغ عن عطل أو شكوى', en: 'Report a fault or complaint' } },
      },
      {
        q: { ar: 'كيف أتابع طلبي؟', en: 'How do I follow up my request?' },
        a: {
          ar: 'أدخل الرقم المرجعي في صفحة متابعة الطلبات لترى حالته. إن لم يكن لديك رقم مرجعي، اتصل على 199.',
          en: 'Enter the reference number on the tracking page to see its status. If you don’t have one, call 199.',
        },
        link: { to: '/support/track', label: { ar: 'تابع طلبك', en: 'Track a request' } },
      },
      {
        q: { ar: 'ماذا أفعل إن لم تكن خدمة ما متاحة عبر الإنترنت؟', en: 'What if a service isn’t available online?' },
        a: {
          ar: 'سيخبرك الموقع بذلك بوضوح، ولن يُرسل أي طلب. يمكنك إتمام المهمة بالاتصال على 199 أو بزيارة مركز خدمة الزبائن.',
          en: 'The site tells you clearly, and nothing is sent. You can finish the task by calling 199 or visiting a service centre.',
        },
        link: { to: '/support/centers', label: { ar: 'مراكز خدمات الزبائن', en: 'Service centres' } },
      },
    ],
  },
];

export default function Faq() {
  const tr = useTr();
  return (
    <>
      <PageHero
        crumbs={[{ to: '/support', label: { ar: 'الدعم', en: 'Support' } }]}
        title={tr({ ar: 'أسئلة شائعة', en: 'Common questions' })}
        lede={tr({ ar: 'إجابات سريعة عن الإنترنت والفواتير والأعطال والشكاوى.', en: 'Quick answers about internet, bills, faults and complaints.' })}
      />
      <section className="section">
        <div className="wrap split split--sticky">
          <aside className="split__intro faq-help" aria-labelledby="faq-help-title">
            <h2 id="faq-help-title" className="h-card">{tr({ ar: 'لم تجد جوابك؟', en: 'Didn’t find your answer?' })}</h2>
            <p>{tr({ ar: 'فريقنا جاهز للمساعدة. اختر الرقم المناسب لطلبك.', en: 'Our team is ready to help. Pick the right line for your request.' })}</p>
            <NumberCard number={contact.hotline} icon="headset" tone="navy" title={tr({ ar: 'خدمة الزبائن', en: 'Customer service' })} body={tr({ ar: 'الاشتراكات والفواتير والاستفسارات.', en: 'Subscriptions, bills and enquiries.' })} />
            <NumberCard number={supportLine.number} icon="wrench" title={tr({ ar: 'الدعم الفني', en: 'Technical support' })} body={tr(supportLine.hours)} />
            <MoreLink to="/support/complaint">{tr({ ar: 'قدّم شكوى أو بلّغ عن عطل', en: 'File a complaint or report a fault' })}</MoreLink>
          </aside>
          <div className="faq-groups">
            {groups.map((g) => (
              <section key={g.title.en} className="faq-group">
                <h2>{tr(g.title)}</h2>
                {g.items.map((it) => (
                  <Item key={it.q.en} q={tr(it.q)}>
                    <p>{tr(it.a)}</p>
                    {it.link && <MoreLink to={it.link.to}>{tr(it.link.label)}</MoreLink>}
                  </Item>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Item({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="faq-item">
      <summary>
        <span>{q}</span>
        <Icon name="chevron" size={18} />
      </summary>
      <div className="faq-item__answer">{children}</div>
    </details>
  );
}

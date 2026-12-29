import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import OuterInner from '@/components/shared/OuterInner';
import PageIntro from '@/components/shared/PageIntro';
import Section from '@/components/shared/Section';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('InnerOuter.title', 'InnerOuter.subtitle');

export default function InnerOuterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('InnerOuter');

  const items = (keys: string[]) => (
    <div className="space-y-6">
      {keys.map((key) => (
        <div key={key}>
          <h3 className="mb-1">{t(`${key}.title`)}</h3>
          <p>{t(`${key}.description`)}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <PageIntro title={t('title')} text={t('subtitle')} />

      <Section title={t('connection.title')}>
        <div className="space-y-6">
          {[
            { key: 'consciousness', outer: 'political', inner: 'individual' },
            { key: 'practice', outer: 'political', inner: 'personal' },
            { key: 'resource', outer: 'outer', inner: 'inner' },
          ].map(({ key, outer, inner }) => (
            <OuterInner
              key={key}
              outer={{ text: t(`connection.${key}.${outer}`) }}
              inner={{ text: t(`connection.${key}.${inner}`) }}
            />
          ))}
        </div>
      </Section>

      <Section title={t('practical.title')}>{items([0, 1, 2, 3].map((index) => `practical.steps.${index}`))}</Section>

      <Section title={t('historical.title')}>
        {items(['abolition', 'suffrage', 'environmental'].map((key) => `historical.examples.${key}`))}
      </Section>

      <Section title={t('meaning.title')}>
        <ul className="list-disc ps-5 space-y-2">
          {[0, 1, 2, 3, 4].map((index) => (
            <li key={index}>{t(`meaning.points.${index}`)}</li>
          ))}
        </ul>
      </Section>

      <section className="callout mt-14">
        <h2 className="mb-3">{t('cta.title')}</h2>
        <p className="mb-6">{t('cta.description')}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
          <Link href={`/${locale}/take-action`} className="button">{t('cta.action')}</Link>
          <Link href={`/${locale}/understanding`} className="link">{t('cta.understanding')}</Link>
          <Link href={`/${locale}/analysis`} className="link">{t('cta.analysis')}</Link>
        </div>
      </section>
    </div>
  );
}

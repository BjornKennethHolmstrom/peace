import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Section from '@/components/shared/Section';
import { faithForPeaceUrl, links } from '@/config/links';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('About.title', 'About.intro');

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('About');

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="space-y-5 text-xl text-muted">
        <h1>{t('title')}</h1>
        <p>{t('intro')}</p>
        <p>
          {t.rich('sister', {
            faith: (chunks) => (
              <a href={faithForPeaceUrl(locale)} className="link">
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>

      <Section title={t('ai.title')}>
        <div className="space-y-4">
          <p>{t('ai.p1')}</p>
          <p>{t('ai.p2')}</p>
        </div>
      </Section>

      <Section title={t('limits.title')}>
        <div className="space-y-4">
          <p>{t('limits.p1')}</p>
          <p>{t('limits.p2')}</p>
        </div>
      </Section>

      <Section title={t('license.title')}>
        <p>
          {t('license.text')}{' '}
          <a href={links.license} className="link">
            {t('license.link')}
          </a>
        </p>
      </Section>

      <Section title={t('contact.title')}>
        <p>
          {t('contact.text')}{' '}
          <a href={links.contact} className="link">
            {t('contact.link')}
          </a>
        </p>
      </Section>
    </div>
  );
}

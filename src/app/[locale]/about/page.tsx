import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { faithForPeaceUrl, links } from '@/config/links';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('About.title', 'About.intro');

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('About');

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-normal mb-6">{t('title')}</h1>
      <div className="text-lg space-y-4 mb-10">
        <p>{t('intro')}</p>
        <p>
          {t.rich('sister', {
            faith: (chunks) => (
              <a href={faithForPeaceUrl(locale)} className="underline hover:text-gray-600">
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>

      <h2 className="text-2xl font-normal mb-4">{t('ai.title')}</h2>
      <div className="space-y-4 mb-10">
        <p>{t('ai.p1')}</p>
        <p>{t('ai.p2')}</p>
      </div>

      <h2 className="text-2xl font-normal mb-4">{t('limits.title')}</h2>
      <div className="space-y-4 mb-10">
        <p>{t('limits.p1')}</p>
        <p>{t('limits.p2')}</p>
      </div>

      <h2 className="text-2xl font-normal mb-4">{t('license.title')}</h2>
      <p className="mb-10">
        {t('license.text')}{' '}
        <a href={links.license} className="underline hover:text-gray-600">
          {t('license.link')}
        </a>
      </p>

      <h2 className="text-2xl font-normal mb-4">{t('contact.title')}</h2>
      <p>
        {t('contact.text')}{' '}
        <a href={links.contact} className="underline hover:text-gray-600">
          {t('contact.link')}
        </a>
      </p>
    </div>
  );
}

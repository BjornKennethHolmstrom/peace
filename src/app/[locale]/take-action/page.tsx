import { use, type ReactNode } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Card from '@/components/ui/card';
import { discordEnabled } from '@/config/features';
import { linksLastChecked, resources } from '@/config/resources';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('DirectActions.title', 'DirectActions.intro');

// Turns tags in the translations, such as <redcross>...</redcross>, into links
const links = Object.fromEntries(
  Object.entries(resources).map(([key, url]) => [
    key,
    function ResourceLink(chunks: ReactNode) {
      return (
        <a href={url} className="underline hover:text-gray-600">
          {chunks}
        </a>
      );
    },
  ])
);

export default function DirectActionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('DirectActions');
  const rich = (key: string) => t.rich(key, links);

  const lastChecked = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(linksLastChecked));

  const titledList = (section: string, count: number) => (
    <ul className="space-y-4">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <h3 className="font-medium">{t(`${section}.items.${index}.title`)}</h3>
          <p>{rich(`${section}.items.${index}.text`)}</p>
        </li>
      ))}
    </ul>
  );

  const bulletList = (key: string) => (
    <ul className="list-disc ps-5 space-y-2">
      {[0, 1, 2].map((index) => (
        <li key={index}>{rich(`${key}.${index}`)}</li>
      ))}
    </ul>
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-normal mb-4">{t('title')}</h1>
      <p className="text-lg mb-8">{t('intro')}</p>

      <section className="border rounded p-6 mb-12">
        <h2 className="text-lg font-medium mb-2">{t('safety.title')}</h2>
        <p className="mb-4">{t('safety.text')}</p>
        <p>{rich('safety.war')}</p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-4">{t('minutes.title')}</h2>
        {titledList('minutes', 3)}
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-4">{t('money.title')}</h2>
        <p className="mb-6">{t('money.intro')}</p>
        <h3 className="font-medium mb-2">{t('money.wide')}</h3>
        <div className="mb-6">{bulletList('money.wideItems')}</div>
        <h3 className="font-medium mb-2">{t('money.local')}</h3>
        <div className="mb-6">{bulletList('money.localItems')}</div>
        <p>{rich('money.more')}</p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-4">{t('skills.title')}</h2>
        <div className="mb-6">{titledList('skills', 5)}</div>
        <p>{t('skills.travel')}</p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-4">{t('home.title')}</h2>
        {bulletList('home.items')}
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-4">{t('together.title')}</h2>
        <p className="mb-4">{t('together.intro')}</p>
        <div className="mb-4">{bulletList('together.items')}</div>
        <p>{rich('together.invite')}</p>
      </section>

      {discordEnabled && (
        <Card className="p-6 mb-12">
          <h2 className="text-xl font-medium mb-4">{t('discord.title')}</h2>
          <p className="mb-6">{t('discord.description')}</p>
          <Link
            href={`/${locale}/discord`}
            className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
          >
            {t('discord.button')}
          </Link>
        </Card>
      )}

      <section id="war" className="border rounded p-6 mb-12 scroll-mt-6">
        <h2 className="text-2xl font-normal mb-4">{t('war.title')}</h2>
        <div className="space-y-4">
          <p>{t('war.text')}</p>
          <p>{rich('war.family')}</p>
          <p>{rich('war.unhcr')}</p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-4">{t('self.title')}</h2>
        <p>{t('self.text')}</p>
      </section>

      <p className="text-lg mb-12">{t('closing')}</p>

      <div className="text-sm text-gray-600 space-y-1">
        <p>{t('checked', { date: lastChecked })}</p>
        <p>{rich('report')}</p>
      </div>
    </div>
  );
}

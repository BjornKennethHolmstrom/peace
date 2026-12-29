import { use, type ReactNode } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageIntro from '@/components/shared/PageIntro';
import Section from '@/components/shared/Section';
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
        <a href={url} className="link">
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
          <h3 className="text-base">{t(`${section}.items.${index}.title`)}</h3>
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
    <div className="max-w-6xl mx-auto px-4 py-10">
      <PageIntro title={t('title')} text={t('intro')} />

      <section className="callout mt-10">
        <h2 className="mb-3">{t('safety.title')}</h2>
        <p className="mb-4">{t('safety.text')}</p>
        <p>{rich('safety.war')}</p>
      </section>

      <Section title={t('minutes.title')}>
        {titledList('minutes', 3)}
      </Section>

      <Section title={t('money.title')}>
        <p className="mb-6">{t('money.intro')}</p>
        <h3 className="mb-2">{t('money.wide')}</h3>
        <div className="mb-6">{bulletList('money.wideItems')}</div>
        <h3 className="mb-2">{t('money.local')}</h3>
        <div className="mb-6">{bulletList('money.localItems')}</div>
        <p>{rich('money.more')}</p>
      </Section>

      <Section title={t('skills.title')}>
        <div className="mb-6">{titledList('skills', 5)}</div>
        <p>{t('skills.travel')}</p>
      </Section>

      <Section title={t('home.title')}>
        {bulletList('home.items')}
      </Section>

      <Section title={t('together.title')}>
        <p className="mb-4">{t('together.intro')}</p>
        <div className="mb-4">{bulletList('together.items')}</div>
        <p>{rich('together.invite')}</p>
      </Section>

      {discordEnabled && (
        <section className="callout mt-14">
          <h2 className="mb-4">{t('discord.title')}</h2>
          <p className="mb-6">{t('discord.description')}</p>
          <Link
            href={`/${locale}/discord`}
            className="button"
          >
            {t('discord.button')}
          </Link>
        </section>
      )}

      <section id="war" className="callout mt-14 scroll-mt-6">
        <h2 className="mb-4">{t('war.title')}</h2>
        <div className="space-y-4">
          <p>{t('war.text')}</p>
          <p>{rich('war.family')}</p>
          <p>{rich('war.unhcr')}</p>
        </div>
      </section>

      <Section title={t('self.title')}>
        <p>{t('self.text')}</p>
      </Section>

      <p className="text-xl mt-14 mb-10">{t('closing')}</p>

      <div className="text-sm text-muted space-y-1">
        <p>{t('checked', { date: lastChecked })}</p>
        <p>{rich('report')}</p>
      </div>
    </div>
  );
}

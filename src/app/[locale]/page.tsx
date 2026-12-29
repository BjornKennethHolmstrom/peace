// src/app/[locale]/page.tsx

import { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import Rings from '@/components/shared/Rings';
import { discordEnabled } from '@/config/features';

const ways = [
  { key: 'understanding', path: 'understanding' },
  { key: 'analysis', path: 'analysis' },
  { key: 'innerOuter', path: 'inner-outer' },
  { key: 'action', path: 'take-action' },
  ...(discordEnabled ? [{ key: 'discord', path: 'discord' }] : []),
];

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale)
  const t = useTranslations('Index')

  return (
    <>
      {/* Opening */}
      <section className="bg-dawn">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-[1.1fr_1fr] md:items-center gap-10">
          <div>
            <h1 className="mb-6 lg:text-6xl">{t('tagline')}</h1>
            <p className="text-xl">{t('text')}</p>
          </div>
          <figure className="w-full max-w-xs md:max-w-md mx-auto text-center">
            <Rings animated className="w-full" />
            <figcaption className="mt-5 text-balance">
              <Link href={`/${locale}/analysis`} className="link">{t('rings')}</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ways in */}
      <ul className="max-w-6xl mx-auto px-4 pt-6">
        {ways.map(({ key, path }) => (
          <li key={key} className="!max-w-none border-b border-sea/20 last:border-b-0 py-8 grid md:grid-cols-[1fr_2fr] gap-x-12 gap-y-2">
            <h2 className="text-3xl">{t(`cards.${key}.title`)}</h2>
            <div>
              <p className="text-lg mb-3">{t(`cards.${key}.description`)}</p>
              <Link href={`/${locale}/${path}`} className="link">
                {t(`cards.${key}.button`)}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

// src/app/[locale]/page.tsx

import { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { discordEnabled } from '@/config/features';

const cards = [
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
    <div className="min-h-screen">
      {/* Opening */}
      <section className="pt-16 pb-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-normal mb-8">
            {t('title')}
          </h1>
          <p className="text-2xl mb-6">
            {t('tagline')}
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            {t('text')}
          </p>
        </div>
      </section>

      {/* Ways in */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2">
          {cards.map(({ key, path }) => (
            <div
              key={key}
              className="flex flex-col items-center p-8 bg-white border rounded hover:border-black transition-colors text-center"
            >
              <h2 className="text-2xl mb-4 font-normal">
                {t(`cards.${key}.title`)}
              </h2>
              <p className="text-gray-600 mb-6">
                {t(`cards.${key}.description`)}
              </p>
              <Link
                href={`/${locale}/${path}`}
                className="mt-auto inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
              >
                {t(`cards.${key}.button`)}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

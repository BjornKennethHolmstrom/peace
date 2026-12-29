// src/components/layout/Header.tsx

'use client'
import Link from 'next/link'
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { discordEnabled } from '@/config/features';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';

export default function Header() {
  const t = useTranslations('Navigation');
  const params = useParams();
  const locale = params.locale;

  return (
    <>
      <header className="w-full py-4 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <div className="flex items-center">
              <Link href={`/${locale}`} className="text-2xl">
                peace
              </Link>
              <p className="text-sm text-gray-600 ms-8 hidden md:block">
                {t('message')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href={`/${locale}/understanding`} className="hover:text-gray-600">
                {t('understanding')}
              </Link>
              <Link href={`/${locale}/inner-outer`} className="hover:text-gray-600">
                {t('innerOuter')}
              </Link>
              <Link href={`/${locale}/analysis`} className="hover:text-gray-600">
                {t('analysis')}
              </Link>
              <Link href={`/${locale}/take-action`} className="hover:text-gray-600">
                {t('takeAction')}
              </Link>
              <Link href={`/${locale}/about`} className="hover:text-gray-600">
                {t('about')}
              </Link>
              {discordEnabled && (
                <Link 
                  href={`/${locale}/discord`}
                  className="px-4 py-1 border border-black hover:bg-black hover:text-white transition-colors"
                >
                  {t('discord')}
                </Link>
              )}
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>
      <div className="w-full bg-gray-50 md:hidden">
        <div className="container mx-auto px-4 py-3">
          <p className="text-sm text-gray-600 text-center">
            {t('message')}
          </p>
        </div>
      </div>
    </>
  );
}

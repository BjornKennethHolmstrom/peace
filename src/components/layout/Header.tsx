// src/components/layout/Header.tsx

'use client'
import { useState } from 'react';
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl';
import { discordEnabled } from '@/config/features';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';

const pages = [
  { key: 'understanding', path: 'understanding' },
  { key: 'innerOuter', path: 'inner-outer' },
  { key: 'analysis', path: 'analysis' },
  { key: 'takeAction', path: 'take-action' },
  { key: 'about', path: 'about' },
  ...(discordEnabled ? [{ key: 'discord', path: 'discord' }] : []),
];

export default function Header() {
  const t = useTranslations('Navigation');
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <header className="print:hidden">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Link href={`/${locale}`} dir="ltr" onClick={() => setOpen(false)} className="flex items-center gap-2 text-2xl font-medium text-sea">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="w-8 h-8">
            <circle cx="50" cy="50" r="48" className="fill-sea" />
            <path
              d="M50 75C50 75 25 55 25 40C25 32 31 25 40 25C45 25 48 28 50 32C52 28 55 25 60 25C69 25 75 32 75 40C75 55 50 75 50 75Z"
              className="fill-white"
            />
          </svg>
          peace
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden px-3 py-1 border border-sea rounded"
        >
          {t('menu')}
        </button>
        <nav
          id="main-menu"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 pb-2 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:pb-0`}
        >
          {pages.map(({ key, path }) => (
            <Link key={key} href={`/${locale}/${path}`} onClick={() => setOpen(false)} className="hover:underline underline-offset-4">
              {t(key)}
            </Link>
          ))}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}

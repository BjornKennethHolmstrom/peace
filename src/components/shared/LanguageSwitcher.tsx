'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { localeNames, locales } from '@/config/i18n';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('Navigation');
  const router = useRouter();
  const pathname = usePathname();

  return (
    <select
      value={locale}
      onChange={(e) => {
        // Swap the language and stay on the same page: /en/dialogue -> /sv/dialogue
        const [, , ...page] = pathname.split('/');
        router.push(['', e.target.value, ...page].join('/'));
      }}
      aria-label={t('language')}
      className="w-fit h-10 px-2 rounded border border-sea bg-white"
    >
      {locales.map((l) => (
        <option key={l} value={l}>
          {localeNames[l]}
        </option>
      ))}
    </select>
  );
}

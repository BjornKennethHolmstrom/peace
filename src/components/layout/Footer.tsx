import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { faithForPeaceUrl } from '@/config/links';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <footer className="bg-white py-8 border-t">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600">{t('Navigation.message')}</p>
        <p className="mt-2 text-sm flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href={`/${locale}/about`} className="text-gray-600 underline hover:text-black">
            {t('Navigation.about')}
          </Link>
          <Link href={`/${locale}/about`} className="text-gray-600 underline hover:text-black">
            {t('Footer.free')}
          </Link>
          <a href={faithForPeaceUrl(locale)} className="text-gray-600 underline hover:text-black">
            {t('Footer.sister')}
          </a>
        </p>
      </div>
    </footer>
  );
}

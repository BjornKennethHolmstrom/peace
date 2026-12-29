import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('Navigation');
  const locale = useLocale();

  return (
    <footer className="bg-white py-8 border-t">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600">Together for Peace</p>
        <p className="mt-2 text-sm">
          <Link href={`/${locale}/about`} className="text-gray-600 underline hover:text-black">
            {t('about')}
          </Link>
        </p>
      </div>
    </footer>
  );
}

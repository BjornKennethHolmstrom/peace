import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { faithForPeaceUrl, links, siteUrl } from '@/config/links';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <footer className="mt-20 print:mt-8 bg-sea text-white print:bg-white print:text-black">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-wrap justify-between gap-x-12 gap-y-6">
        <div>
          <p className="text-lg font-medium print:hidden">{t('Navigation.message')}</p>
          <p>
            <span className="hidden print:inline">{siteUrl} </span>
            <Link href={`/${locale}/about`} className="hover:underline">{t('Footer.free')}</Link>
          </p>
        </div>
        <ul className="flex flex-wrap items-start gap-x-6 gap-y-2 print:hidden">
          <li><Link href={`/${locale}/about`} className="hover:underline">{t('Navigation.about')}</Link></li>
          <li><a href={links.source} className="hover:underline">{t('Footer.source')}</a></li>
          <li><a href={faithForPeaceUrl(locale)} className="hover:underline">{t('Footer.sister')}</a></li>
        </ul>
      </div>
    </footer>
  );
}

import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import OuterInner from '@/components/shared/OuterInner';
import PageIntro from '@/components/shared/PageIntro';
import Rings, { type Barrier } from '@/components/shared/Rings';
import Section from '@/components/shared/Section';
import { pageMetadata } from '@/lib/metadata';

// Each shift answers one of the four barriers to peace
const shifts: { key: string; barrier: Barrier }[] = [
  { key: 'competition', barrier: 'competition' },
  { key: 'identity', barrier: 'sovereignty' },
  { key: 'scarcity', barrier: 'resources' },
  { key: 'separation', barrier: 'freerider' },
];

export const generateMetadata = pageMetadata('Understanding.title', 'Understanding.description');

export default function Understanding({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Understanding');

  const items = (section: string, keys: string[]) => (
    <div className="space-y-6">
      {keys.map((key) => (
        <div key={key}>
          <h3 className="mb-1">{t(`${section}.${key}.title`)}</h3>
          <p>{t(`${section}.${key}.description`)}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <PageIntro title={t('title')} text={t('description')} />

      <Section title={t('why.title')}>{items('why', ['human', 'resources', 'collaboration'])}</Section>

      <Section title={t('concepts.title')}>{items('concepts', ['mutual', 'needs', 'cooperation'])}</Section>

      <Section title={t('inner.title')}>
        <p className="text-lg mb-10">{t('inner.description')}</p>
        <div className="space-y-12">
          {shifts.map(({ key, barrier }) => (
            <div key={key}>
              <div className="flex items-center gap-3 mb-4">
                <Rings only={barrier} className="w-12 h-12 shrink-0" />
                <h3>{t(`inner.${key}.title`)}</h3>
              </div>
              <OuterInner
                outer={{ label: t('inner.labels.inTheSystem'), text: t(`inner.${key}.inTheSystem`) }}
                inner={{ label: t('inner.labels.inOurMinds'), text: t(`inner.${key}.inOurMinds`) }}
              />
              <p className="mt-4">
                <strong className="font-medium">{t('inner.labels.theShift')}:</strong> {t(`inner.${key}.theShift`)}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t('practical.title')}>
        <div className="space-y-8">
          {[
            { key: 'research', points: ['sources', 'context', 'perspectives'] },
            { key: 'analysis', points: ['factors', 'interests', 'solutions'] },
          ].map(({ key, points }) => (
            <div key={key}>
              <h3 className="mb-1">{t(`practical.${key}.title`)}</h3>
              <p className="mb-3">{t(`practical.${key}.description`)}</p>
              <ul className="list-disc ps-5 space-y-1">
                {points.map((point) => (
                  <li key={point}>{t(`practical.${key}.points.${point}`)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <section className="callout mt-14 space-y-4">
        <h2>{t('action.title')}</h2>
        <p>{t('action.description')}</p>
        <p>{t('action.conclusion')}</p>
      </section>
    </div>
  );
}

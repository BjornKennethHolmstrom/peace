import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { CaseStudy } from '@/components/analysis/CaseStudy';
import { PathsToPeace } from '@/components/analysis/PathsToPeace';
import OuterInner from '@/components/shared/OuterInner';
import PageIntro from '@/components/shared/PageIntro';
import Rings, { type Barrier } from '@/components/shared/Rings';
import Section from '@/components/shared/Section';
import { pageMetadata } from '@/lib/metadata';

const barriers: Barrier[] = ['sovereignty', 'resources', 'competition', 'freerider'];

export const generateMetadata = pageMetadata('Analysis.title', 'Analysis.introduction');

export default function AnalysisPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Analysis');

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <PageIntro title={t('title')} text={t('introduction')} />

      <Section title={t('barriers.title')}>
        <p className="text-lg mb-10">{t('barriers.description')}</p>
        <div className="space-y-14">
          {barriers.map((barrier) => (
            <div key={barrier}>
              <div className="flex items-center gap-4 mb-5">
                <Rings only={barrier} className="w-16 h-16 shrink-0" />
                <h3 className="text-xl">{t(`barriers.${barrier}.title`)}</h3>
              </div>
              <OuterInner
                outer={{ label: t('barriers.labels.structural'), text: t(`barriers.${barrier}.structural`) }}
                inner={{ label: t('barriers.labels.consciousness'), text: t(`barriers.${barrier}.consciousness`) }}
              />
              <div className="my-6">
                <p className="font-medium mb-1">{t('barriers.labels.need')}</p>
                <p>{t(`barriers.${barrier}.need`)}</p>
              </div>
              <p className="font-medium mb-2 break-after-avoid">{t('barriers.labels.whatsNeeded')}</p>
              <OuterInner
                outer={{ label: t('barriers.labels.structures'), text: t(`barriers.${barrier}.structures`) }}
                inner={{ label: t('barriers.labels.mindsets'), text: t(`barriers.${barrier}.mindsets`) }}
              />
            </div>
          ))}
        </div>
      </Section>

      <CaseStudy />
      <PathsToPeace />
    </div>
  );
}

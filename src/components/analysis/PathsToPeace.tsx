// src/components/analysis/PathsToPeace.tsx
import { useTranslations } from 'next-intl';
import OuterInner from '@/components/shared/OuterInner';
import Section from '@/components/shared/Section';

export const PathsToPeace = () => {
  const t = useTranslations('Analysis.pathsToPeace');

  return (
    <Section title={t('title')}>
      <p className="text-lg mb-10">{t('description')}</p>
      <div className="space-y-10">
        {[0, 1, 2, 3, 4].map((index) => (
          <div key={index}>
            <h3 className="mb-3">{t(`paths.${index}.title`)}</h3>
            <OuterInner
              outer={{
                label: t('labels.systemsWeBuild'),
                text: t(`paths.${index}.systems`),
                points: [0, 1].map((point) => t(`paths.${index}.systemPoints.${point}`)),
              }}
              inner={{
                label: t('labels.mindsetsCultivate'),
                text: t(`paths.${index}.mindsets`),
                points: [0, 1].map((point) => t(`paths.${index}.mindsetPoints.${point}`)),
              }}
            />
          </div>
        ))}
      </div>
    </Section>
  );
};

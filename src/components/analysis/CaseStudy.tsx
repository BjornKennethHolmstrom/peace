// src/components/analysis/CaseStudy.tsx
'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import Card from '@/components/ui/card';

const sources = {
  un: 'https://news.un.org/en/story/2022/03/1113152',
  ohchr: 'https://ukraine.ohchr.org/en/reports/protection-of-civilians',
  icc: 'https://www.icc-cpi.int/situations/ukraine',
  tribunal: 'https://www.coe.int/en/web/special-tribunal-ukraine/about',
} as const;

const sourceKeys = Object.keys(sources) as (keyof typeof sources)[];

export const CaseStudy = () => {
  const t = useTranslations('Analysis.caseStudies.ukraineConflict');

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-normal mb-2">{t('title')}</h2>
      <p className="text-sm text-gray-600 mb-8">{t('updated')}</p>

      <h3 className="text-xl font-normal mb-4">{t('what.title')}</h3>
      <div className="space-y-4 mb-10">
        <p>{t('what.p1')}</p>
        <p>{t('what.p2')}</p>
        <p>{t('what.p3')}</p>
      </div>

      <h3 className="text-xl font-normal mb-4">{t('people.title')}</h3>
      <div className="space-y-4 mb-10">
        <p>{t('people.p1')}</p>
        <p>{t('people.p2')}</p>
      </div>

      <h3 className="text-xl font-normal mb-4">{t('views.title')}</h3>
      <p className="mb-6">{t('views.intro')}</p>
      <div className="grid gap-6 md:grid-cols-2 mb-10">
        {[0, 1, 2, 3].map((index) => (
          <Card key={index} className="p-6">
            <h4 className="text-lg font-medium mb-3">{t(`views.items.${index}.title`)}</h4>
            <p className="text-gray-600">{t(`views.items.${index}.text`)}</p>
          </Card>
        ))}
      </div>

      <h3 className="text-xl font-normal mb-4">{t('barriers.title')}</h3>
      <ul className="list-disc ps-5 space-y-2 mb-10">
        {[0, 1, 2, 3].map((index) => (
          <li key={index}>
            <strong>{t(`barriers.items.${index}.title`)}:</strong> {t(`barriers.items.${index}.text`)}
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-normal mb-4">{t('needs.title')}</h3>
      <p className="mb-4">{t('needs.intro')}</p>
      <ul className="list-disc ps-5 space-y-2 mb-6">
        {[0, 1, 2, 3, 4].map((index) => (
          <li key={index}>
            <strong>{t(`needs.items.${index}.title`)}:</strong> {t(`needs.items.${index}.text`)}
          </li>
        ))}
      </ul>
      <p className="mb-10">{t('needs.closing')}</p>

      <h3 className="text-lg font-normal mb-3">{t('sources.title')}</h3>
      <ul className="text-sm space-y-1">
        {sourceKeys.map((key) => (
          <li key={key}>
            <a href={sources[key]} className="underline hover:text-gray-600">
              {t(`sources.${key}`)}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

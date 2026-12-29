// src/components/analysis/CaseStudy.tsx
'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import Card from '@/components/ui/card';

// Numbered in the order they are cited
const sources = [
  { key: 'un', url: 'https://news.un.org/en/story/2022/03/1113152' },
  { key: 'truce', url: 'https://www.aljazeera.com/news/2026/12/26/russian-missile-attack-hits-kyiv-after-christmas-truce-ends-says-mayor' },
  { key: 'ohchr', url: 'https://ukraine.ohchr.org/sites/default/files/2026-12/Ukraine_protection_of_civilians_in_armed_conflict_November_ENG.pdf' },
  { key: 'icc', url: 'https://www.icc-cpi.int/news/situation-ukraine-icc-judges-issue-arrest-warrants-against-vladimir-vladimirovich-putin-and' },
  { key: 'tribunal', url: 'https://www.coe.int/en/web/special-tribunal-ukraine/about' },
] as const;

type SourceKey = (typeof sources)[number]['key'];

export const CaseStudy = () => {
  const t = useTranslations('Analysis.caseStudies.ukraineConflict');

  const cite = (key: SourceKey) => {
    const index = sources.findIndex((source) => source.key === key);
    return (
      <sup className="ms-1">
        <a href={sources[index].url} aria-label={t(`sources.${key}`)} className="underline hover:text-gray-600">
          [{index + 1}]
        </a>
      </sup>
    );
  };

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-normal mb-2">{t('title')}</h2>
      <p className="text-sm text-gray-600 mb-8">{t('updated')}</p>

      <h3 className="text-xl font-normal mb-4">{t('what.title')}</h3>
      <div className="space-y-4 mb-10">
        <p>{t('what.p1')}{cite('un')}</p>
        <p>{t('what.p2')}{cite('truce')}</p>
        <p>{t('what.p3')}</p>
      </div>

      <h3 className="text-xl font-normal mb-4">{t('people.title')}</h3>
      <div className="space-y-4 mb-10">
        <p>{t('people.p1')}{cite('ohchr')}</p>
        <p>{t('people.p2')}{cite('icc')}</p>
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
            {index === 2 && cite('tribunal')}
          </li>
        ))}
      </ul>
      <p className="mb-10">{t('needs.closing')}</p>

      <h3 className="text-lg font-normal mb-3">{t('sources.title')}</h3>
      <ol className="list-decimal ps-5 text-sm space-y-1">
        {sources.map(({ key, url }) => (
          <li key={key}>
            <a href={url} className="underline hover:text-gray-600">
              {t(`sources.${key}`)}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
};

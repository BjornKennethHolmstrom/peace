import { getTranslations } from 'next-intl/server';

type Params = { params: Promise<{ locale: string }> };

// Gives a page its own translated title and description.
// Both arguments are keys in messages/*.json, e.g. 'About.title'.
export function pageMetadata(titleKey: string, descriptionKey: string) {
  return async ({ params }: Params) => {
    const { locale } = await params;
    const t = await getTranslations({ locale });

    return { title: t(titleKey), description: t(descriptionKey) };
  };
}

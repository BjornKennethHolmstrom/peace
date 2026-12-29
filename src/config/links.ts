const github = 'https://github.com/BjornKennethHolmstrom/peace';

export const siteUrl = 'https://bjornkennethholmstrom.github.io/peace/';

export const links = {
  source: github,
  contact: `${github}/issues`,
  license: `${github}/blob/main/LICENSE.md`,
};

// The sister site, in the same language
export const faithForPeaceUrl = (locale: string) =>
  `https://bjornkennethholmstrom.github.io/faith-for-peace/${locale}/`;

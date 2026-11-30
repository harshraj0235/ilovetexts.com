import { generateAlternates, ogImageUrl, fitTitle, fitDescription } from './seo';

export function workflowMetadata(lang, path, title, description) {
  const fitted = fitTitle(title);
  const socialTitle = typeof fitted === 'string' ? fitted : fitted.absolute;
  const image = ogImageUrl('workflow', path.split('/').filter(Boolean).pop() || 'workflows');
  return {
    title: fitted,
    description: fitDescription(description),
    alternates: generateAlternates(lang, path, { canonicalLocale: 'en', locales: ['en'] }),
    robots: {
      index: lang === 'en',
      follow: true,
      googleBot: { index: lang === 'en', follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: `https://ilovetexts.com${path}`,
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  };
}

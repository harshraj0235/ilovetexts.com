// ═══════════════════════════════════════════════════════
// SEO Helper — Meta tags, Schema markup, OG generation
// Upgraded: Unique meta per tool, removed fake ratings,
// added ItemList, WebSite, Organization schemas
// Enhanced: speakable, UseAction, sameAs, dateModified
// ═══════════════════════════════════════════════════════

import { SITE, isLocalizedToolReady, isLocalizedCategoryReady, getReadyToolLocales, getReadyCategoryLocales } from './tools-config';
import { getToolSEO } from './tools-seo-data';
import { buildCanonical, LANG_CODES } from './i18n';
import { INDEXABLE_TOOL_LOCALES, PRIMARY_CONTENT_LOCALE, isIndexableToolLocale } from './search-indexing';

const TITLE_SUFFIX = ` | ${SITE.name}`;
const DISPLAY_TITLE = 60; // ≈ what Google shows before truncating (~600px)
const MAX_TITLE = 70;     // beyond this, trim at a natural separator

function trimTitle(title, max) {
  if (title.length <= max) return title;
  for (const sep of [' — ', ' - ', ' | ', ' (', ': ', ', ']) {
    const idx = title.lastIndexOf(sep, max);
    if (idx >= 25) return title.slice(0, idx).trim();
  }
  const cut = title.lastIndexOf(' ', max);
  return title.slice(0, cut > 25 ? cut : max).trim();
}

// Returns a Next.js metadata title. Short titles get the " | ilovetexts"
// brand suffix from the layout template. Longer keyword-rich titles drop the
// suffix (so keywords are not pushed past the truncation point) and are only
// trimmed when they are clearly too long.
export function fitTitle(title) {
  if (!title) return title;
  if (title.length + TITLE_SUFFIX.length <= DISPLAY_TITLE) return title;
  return { absolute: trimTitle(title, MAX_TITLE) };
}

export function fitDescription(text, max = 158) {
  if (!text || text.length <= max) return text;
  const sentenceEnd = text.lastIndexOf('. ', max);
  if (sentenceEnd >= 90) return text.slice(0, sentenceEnd + 1);
  const cut = text.lastIndexOf(' ', max - 1);
  return `${text.slice(0, cut > 0 ? cut : max - 1).replace(/[,;:\s]+$/, '')}…`;
}

// Path-based (no query string) so robots.txt "/*?*" never blocks it —
// Google Discover requires a crawlable image at least 1200px wide.
export function ogImageUrl(...parts) {
  return `${SITE.url}/og/${parts.map(encodeURIComponent).join('/')}.png`;
}

// Use a fixed build date to prevent hydration mismatches and schema spam
const BUILD_DATE = '2026-09-15';

function getLocale(lang) {
  const map = { en: 'en_US', hi: 'hi_IN', pt: 'pt_BR', es: 'es_ES', de: 'de_DE', id: 'id_ID' };
  return map[lang] || 'en_US';
}

export function generateAlternates(lang, path, options = {}) {
  const canonicalLocale = options.canonicalLocale || lang;
  const locales = options.locales || LANG_CODES;
  const canonical = buildCanonical(canonicalLocale, path);
  // hreflang needs at least two reciprocal versions to mean anything.
  if (locales.length < 2) return { canonical };
  const languages = { 'x-default': buildCanonical(PRIMARY_CONTENT_LOCALE, path) };
  locales.forEach(code => {
    languages[code] = buildCanonical(code, path);
  });
  return { canonical, languages };
}

export function generateToolMeta(tool, category, lang = 'en') {
  const seoData = getToolSEO(tool.slug);
  const localeReady = isLocalizedToolReady(lang, tool.slug);
  // Untranslated localized pages fall back to English copy; never present them as separate results.
  const localized = lang === 'en' || localeReady;

  const rawTitle = (localized && tool.content?.metaTitle)
    || seoData?.metaTitle
    || `${tool.name} — Free Online Tool`;

  const rawDescription = (localized && tool.content?.metaDescription)
    || seoData?.metaDescription
    || `${tool.description} Free, fast, no signup required.`;

  const title = fitTitle(rawTitle);
  const socialTitle = typeof title === 'string' ? title : title.absolute;
  const description = fitDescription(rawDescription);
  const path = `/${category.id}/${tool.slug}`;
  const canIndex = isIndexableToolLocale(lang) && localeReady;
  const readyLocales = getReadyToolLocales(tool.slug, INDEXABLE_TOOL_LOCALES);
  const image = ogImageUrl('tool', category.id, tool.slug);

  return {
    title,
    description,
    keywords: seoData?.keywords?.slice(0, 10),
    openGraph: {
      title: socialTitle,
      description,
      url: buildCanonical(canIndex ? lang : PRIMARY_CONTENT_LOCALE, path),
      siteName: SITE.name,
      type: 'website',
      locale: getLocale(lang),
      images: [{ url: image, width: 1200, height: 630, alt: tool.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [image],
    },
    alternates: generateAlternates(lang, path, {
      canonicalLocale: canIndex ? lang : PRIMARY_CONTENT_LOCALE,
      locales: readyLocales,
    }),
    robots: {
      index: canIndex,
      follow: true,
      googleBot: {
        index: canIndex,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
  };
}

export function generateCategoryMeta(category, t = null, lang = 'en') {
  const count = category.tools.length;
  const baseName = /tools$/i.test(category.name.trim()) ? category.name.trim() : `${category.name.trim()} Tools`;
  const title = fitTitle(`${count} Free ${baseName} Online — No Signup`);
  const socialTitle = typeof title === 'string' ? title : title.absolute;
  const topTools = category.tools.slice(0, 3).map(tool => tool.name).join(', ');
  const description = fitDescription(`${category.description} ${count} free tools including ${topTools}. Works in your browser, no account needed.`);

  const path = `/${category.id}`;
  const localeReady = isLocalizedCategoryReady(lang, category.id);
  const canIndex = isIndexableToolLocale(lang) && localeReady;
  const readyLocales = getReadyCategoryLocales(category.id, INDEXABLE_TOOL_LOCALES);
  const image = ogImageUrl('category', category.id);

  return {
    title,
    description,
    openGraph: {
      title: socialTitle,
      description,
      url: buildCanonical(canIndex ? lang : PRIMARY_CONTENT_LOCALE, path),
      siteName: SITE.name,
      type: 'website',
      locale: getLocale(lang),
      images: [{ url: image, width: 1200, height: 630, alt: category.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [image],
    },
    alternates: generateAlternates(lang, path, {
      canonicalLocale: canIndex ? lang : PRIMARY_CONTENT_LOCALE,
      locales: readyLocales,
    }),
    robots: {
      index: canIndex,
      follow: true,
      googleBot: { index: canIndex, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    },
  };
}

export function generateFAQSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateToolSchema(tool, category, t, lang = 'en') {
  const toolUrl = buildCanonical(lang, `/${category.id}/${tool.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${toolUrl}#webapp`,
    name: `${tool.name} — ${SITE.name}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: t.schema.operatingSystem,
    browserRequirements: t.schema.browserRequirements,
    url: toolUrl,
    description: tool.description,
    // datePublished uses the site launch date — do NOT use new Date() here
    // as that would tell Google every tool was just published today.
    datePublished: '2025-08-01',
    dateModified: tool.content?.updatedAt || BUILD_DATE,
    inLanguage: lang === 'en' ? 'en-US' : lang,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      t.schema.feature1,
      t.schema.feature2,
      t.schema.feature3,
      t.schema.feature4,
      t.schema.feature5,
      t.schema.feature6,
    ],
    // aggregateRating deliberately omitted: there is no server-side review
    // system, and invented ratings violate Google's structured-data policies.
    author: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    creator: {
      '@type': 'Person',
      name: 'Harsh Raj',
      url: 'https://www.linkedin.com/in/harshitpatel9/',
    },
    potentialAction: {
      '@type': 'UseAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: toolUrl,
      },
      name: t.schema.useAction.replace('{toolName}', tool.name),
    },
  };
}

export function generateBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateHowToSchema(tool, steps, t) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: t.schema.howToName.replace('{toolName}', tool.name),
    description: t.schema.howToDesc.replace('{toolName}', tool.name).replace('{domain}', SITE.domain),
    totalTime: 'PT1M',
    tool: {
      '@type': 'HowToTool',
      name: t.schema.howToTool,
    },
    step: steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.title,
      text: step.description,
    })),
  };
}

// ItemList schema for category pages.
export function generateItemListSchema(category) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE.url}/${category.id}#itemlist`,
    name: `${category.name} Tools`,
    description: category.description,
    numberOfItems: category.tools.length,
    itemListElement: category.tools.map((tool, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      '@id': `${SITE.url}/${category.id}/${tool.slug}`,
      name: tool.name,
      url: `${SITE.url}/${category.id}/${tool.slug}`,
      description: tool.description,
    })),
  };
}

// WebSite schema establishes the primary site entity.
export function generateWebSiteSchema(t, lang = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: t?.siteDescription || SITE.description,
    inLanguage: getLocale(lang).replace('_', '-'),
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// Organization schema — establishes brand entity in Knowledge Graph
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    // Google requires logo to be at least 112x112px for Knowledge Panel
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/og-image.png`,
      width: 1200,
      height: 630,
    },
    description: SITE.description,
    // foundingDate: use the actual launch year, not a placeholder
    foundingDate: '2025',
    founder: {
      '@type': 'Person',
      name: 'Harsh Raj',
      url: 'https://www.linkedin.com/in/harshitpatel9/',
      sameAs: [
        'https://www.linkedin.com/in/harshitpatel9/',
        'https://github.com/harshraj0235',
      ],
    },
    // sameAs helps Google connect your brand across platforms (Knowledge Graph)
    sameAs: [
      'https://github.com/harshraj0235/ilovetexts.com',
      'https://www.linkedin.com/in/harshitpatel9/',
      'https://www.producthunt.com/products/ilovetexts',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: `${SITE.url}/contact`,
      email: 'Contact@ilovetexts.com',
      availableLanguage: ['English', 'Hindi', 'Spanish', 'Portuguese', 'German', 'Indonesian'],
    },
  };
}

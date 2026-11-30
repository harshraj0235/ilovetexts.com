import Link from 'next/link';
import { CATEGORIES, SITE, getAllTools } from '@/lib/tools-config';
import { getTranslations } from '@/lib/i18n';
import { generateWebSiteSchema, generateOrganizationSchema, generateAlternates, generateFAQSchema, ogImageUrl } from '@/lib/seo';
import CommandCenter from '@/components/CommandCenter';
import HtmlDirectory from '@/components/HtmlDirectory';
import WorkspaceSwitch from '@/components/WorkspaceSwitch';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getTranslations(lang);
  const isEn = lang === 'en';

  // `absolute` stops the layout template from appending " | ilovetexts" a second time.
  return {
    title: { absolute: t.siteTitle },
    description: t.siteDescription,
    keywords: t.siteKeywords,
    alternates: {
      canonical: isEn ? SITE.url : `${SITE.url}/${lang}`,
      languages: generateAlternates(lang, '/').languages,
    },
    openGraph: {
      title: t.siteTitle,
      description: t.siteDescription,
      url: isEn ? SITE.url : `${SITE.url}/${lang}`,
      siteName: SITE.name,
      type: 'website',
      locale: { en: 'en_US', hi: 'hi_IN', pt: 'pt_BR', es: 'es_ES', de: 'de_DE', id: 'id_ID' }[lang] || 'en_US',
      images: [
        {
          url: ogImageUrl('home'),
          width: 1200,
          height: 630,
          alt: t.siteTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.siteTitle,
      description: t.siteDescription,
      images: [ogImageUrl('home')],
      creator: '@ilovetexts',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
  };
}

// High-intent tools that searchers look for by name. Order = visual priority.
const POPULAR_TOOL_SLUGS = [
  'word-counter', 'merge-pdf', 'compress-pdf', 'pdf-to-word',
  'compress-image', 'remove-background', 'passport-photo-maker', 'jpg-to-pdf',
  'grammar-checker', 'text-to-handwriting', 'ai-text-humanizer', 'json-formatter',
  'uppercase', 'typing-speed-test', 'resume-builder', 'rupees-to-words',
];

const HOME_FAQS = [
  {
    question: 'Are the tools on ilovetexts really free?',
    answer: 'Yes. Every tool on ilovetexts can be used for free without creating an account. There are no watermarks on downloads and no daily usage caps on the core tools.',
  },
  {
    question: 'Do my files get uploaded to a server?',
    answer: 'Most text, PDF and image tools process your data directly in your browser, so files never leave your device. A few tools that need an external service, such as the grammar checker or text-to-speech, say so on their page before you use them.',
  },
  {
    question: 'Can I use these tools on my phone?',
    answer: 'Yes. Every tool works in modern mobile browsers on Android and iPhone. You can also install ilovetexts as an app from your browser menu for quicker access.',
  },
  {
    question: 'Which tools are the most popular?',
    answer: 'The word counter, merge PDF, compress PDF, PDF to Word, image compressor, background remover and passport photo maker are the most used tools. You can search all tools with the search box at the top of the page.',
  },
];

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getTranslations(lang);
  const jsonLdWebSite = generateWebSiteSchema(t, lang);
  const jsonLdOrg = generateOrganizationSchema();
  const lp = (path) => (lang === 'en' ? path : `/${lang}${path}`);
  const allTools = getAllTools(lang);
  const toolCount = allTools.length;
  const popularTools = POPULAR_TOOL_SLUGS
    .map((slug) => allTools.find((tool) => tool.slug === slug))
    .filter(Boolean);
  const faqSchema = lang === 'en' ? generateFAQSchema(HOME_FAQS) : null;
  // Only the fields the client-side search needs.
  const searchTools = allTools.map(({ slug, name, description, icon, keywords, categoryId, categoryName }) => ({
    slug, name, description, icon, keywords: typeof keywords === 'string' ? keywords : '', categoryId, categoryName,
  }));
  const categories = CATEGORIES.map(({ id, name, icon, color, description, tools }) => ({
    id, name, icon, color, description, tools: tools.map(({ slug, name: toolName }) => ({ slug, name: toolName })),
  }));

  return (
    <>
      <script id="schema-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }} />
      <script id="schema-org" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }} />
      {faqSchema && <script id="schema-home-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <WorkspaceSwitch lang={lang} />

      <CommandCenter
        categories={categories}
        tools={searchTools}
        heading={lang === 'en' ? 'Free online text, PDF & image tools' : undefined}
        headingHighlight={lang === 'en' ? 'that just work.' : undefined}
        lang={lang}
        t={t}
      />

      <section className="container home-callout" aria-label="Exam photo resizer">
        <Link href="/exam-photo-resizer" prefetch={false} className="home-callout-card">
          <span className="home-popular-icon" aria-hidden="true">🎓</span>
          <span className="home-popular-text">
            <strong>Exam Photo &amp; Signature Resizer</strong>
            <span>Exact KB and pixel sizes for UPSC, SSC, NEET, JEE, CUET and IBPS forms — free, on your phone.</span>
          </span>
          <span className="home-callout-cta" aria-hidden="true">Resize →</span>
        </Link>
      </section>

      <section className="container home-popular" aria-labelledby="popular-tools-heading">
        <h2 id="popular-tools-heading" className="home-section-title">Most popular free tools</h2>
        <ul className="home-popular-grid">
          {popularTools.map((tool) => (
            <li key={tool.slug}>
              <Link href={lp(`/${tool.categoryId}/${tool.slug}`)} prefetch={false} className="home-popular-card">
                <span className="home-popular-icon" aria-hidden="true">{tool.icon}</span>
                <span className="home-popular-text">
                  <strong>{tool.name}</strong>
                  <span>{tool.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <HtmlDirectory categories={CATEGORIES} lang={lang} />

      {lang === 'en' && (
        <section className="container home-faq" aria-labelledby="home-faq-heading">
          <h2 id="home-faq-heading" className="home-section-title">Frequently asked questions</h2>
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="home-faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
          <p className="home-extra-link">
            Preparing for coding interviews? Try the{' '}
            {/* Static HTML app in /public, not a Next.js route, so a plain anchor is required. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/faang-tracker/index.html">FAANG Interview Tracker</a>.
          </p>
        </section>
      )}
    </>
  );
}

import { getAllTools, CATEGORIES, isLocalizedToolReady, isLocalizedCategoryReady, getReadyToolLocales, getReadyCategoryLocales } from '@/lib/tools-config';
import { LANG_CODES, buildCanonical } from '@/lib/i18n';
import { INDEXABLE_TOOL_LOCALES, isPublishedDate } from '@/lib/search-indexing';
import { BLOG_POSTS } from '@/app/[lang]/blog/page';
import { EXAM_SLUGS, CHECKED_ON as EXAM_SPECS_CHECKED_ON } from '@/lib/exam-photo.mjs';

// Blog URLs come straight from the published, de-duplicated post list so the
// sitemap can never drift from what the site actually serves.
const EN_BLOG_SLUGS = BLOG_POSTS.map(({ slug, date, updated, lang }) => ({ slug, date: updated || date, lang }));

// Stable dates — only update when content actually changes
// Using a fixed deploy date prevents "everything changed today" signal to Google
const SITE_LAUNCH = '2025-08-01';
const TOOLS_LAST_UPDATED = '2026-11-30';  // Update this when you add/update tools
const CONTENT_LAST_UPDATED = '2026-11-30'; // Update this when you update content

function getAlternatesXml(path, locales = LANG_CODES) {
  // hreflang only makes sense between two or more reciprocal, indexable versions.
  if (locales.length < 2) return '';
  let xml = `  <xhtml:link rel="alternate" hreflang="x-default" href="${buildCanonical('en', path)}" />\n`;
  locales.forEach(code => {
    xml += `  <xhtml:link rel="alternate" hreflang="${code}" href="${buildCanonical(code, path)}" />\n`;
  });
  return xml;
}

export const dynamic = 'force-static'; // Cache sitemap — only regenerate on redeploy

export async function GET(request, { params }) {
  const { lang } = await params;
  if (!LANG_CODES.includes(lang)) {
    return new Response('Not Found', { status: 404 });
  }

  const allTools = getAllTools();
  let urlsXml = '';

  // ── Deduplication guard ─────────────────────────────────────────────
  // Prevents duplicate <url> entries even if source data has duplicates.
  // This ensures the issue never recurs regardless of data quality.
  const seen = new Set();
  const addUrl = (path, priority, changefreq, date, locales = LANG_CODES) => {
    const loc = buildCanonical(lang, path);
    if (seen.has(loc)) return; // skip duplicate
    seen.add(loc);
    urlsXml += `<url>\n  <loc>${loc}</loc>\n${getAlternatesXml(path, locales)}  <lastmod>${date}</lastmod>\n  <changefreq>${changefreq}</changefreq>\n  <priority>${priority}</priority>\n</url>\n`;
  };

  // Home — every locale has a translated homepage hero and navigation.
  addUrl('/', '1.0', 'daily', CONTENT_LAST_UPDATED);

  // Tool and category URLs are only discoverable in
  // locales that have a complete, reviewable experience. Do not place a
  // non-canonical translation or an unpublished article in a sitemap.
  if (INDEXABLE_TOOL_LOCALES.includes(lang)) {
    // Only self-canonical pages belong here. Untranslated localized copies are
    // served with noindex + an English canonical, so listing them would send
    // Google contradictory signals.
    CATEGORIES
      .filter((cat) => isLocalizedCategoryReady(lang, cat.id))
      .forEach((cat) => addUrl(`/${cat.id}`, '0.9', 'weekly', TOOLS_LAST_UPDATED, getReadyCategoryLocales(cat.id, INDEXABLE_TOOL_LOCALES)));
    allTools
      .filter((tool) => isLocalizedToolReady(lang, tool.slug))
      .forEach((tool) => addUrl(`/${tool.categoryId}/${tool.slug}`, '0.85', 'weekly', tool.content?.updatedAt || TOOLS_LAST_UPDATED, getReadyToolLocales(tool.slug, INDEXABLE_TOOL_LOCALES)));

  }

  // English-only editorial and legal pages belong only in the English sitemap.
  if (lang === 'en') {
    addUrl('/blog', '0.7', 'weekly', CONTENT_LAST_UPDATED, ['en']);
    ['workflows', 'workflows/statement-review', 'office'].forEach(path =>
      addUrl(`/${path}`, '0.7', 'monthly', '2026-09-12', ['en'])
    );
    addUrl('/workflows/application-ready', '0.7', 'monthly', '2026-09-13', ['en']);
    addUrl('/exam-photo-resizer', '0.9', 'weekly', EXAM_SPECS_CHECKED_ON, ['en']);
    EXAM_SLUGS.forEach((slug) => addUrl(`/exam-photo-resizer/${slug}`, '0.9', 'weekly', EXAM_SPECS_CHECKED_ON, ['en']));
    [
      'bulk-id-card-generator',
      'bulk-report-card-generator',
      'bulk-fee-receipt-generator',
      'bulk-appointment-offer-letter-generator',
      'bulk-event-badge-generator',
      'bulk-product-label-generator',
    ].forEach((slug) => addUrl(`/workflows/${slug}`, '0.8', 'monthly', '2026-10-07', ['en']));
    EN_BLOG_SLUGS
      .filter((post) => !post.lang && isPublishedDate(post.date))
      .forEach((post) => addUrl(`/blog/${post.slug}`, '0.7', 'monthly', post.date, ['en']));
    ['about', 'privacy', 'terms', 'contact', 'tools', 'resources'].forEach((page) =>
      addUrl(`/${page}`,
        page === 'tools' ? '0.8' : '0.4',
        page === 'tools' ? 'weekly' : 'yearly',
        page === 'tools' ? TOOLS_LAST_UPDATED : SITE_LAUNCH,
        ['en']
      )
    );
  }

  // A reviewed language-specific article is independently canonical even when
  // the broader tool catalogue for that locale is not ready for indexation.
  EN_BLOG_SLUGS
    .filter((post) => post.lang === lang && isPublishedDate(post.date))
    .forEach((post) => addUrl(`/blog/${post.slug}`, '0.7', 'monthly', post.date, [lang]));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}


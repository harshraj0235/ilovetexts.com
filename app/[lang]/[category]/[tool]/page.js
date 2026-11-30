import { getAllTools, getTool, getRelatedTools, getCrossLinks, CATEGORIES, SITE } from '@/lib/tools-config';
import { generateToolMeta, generateFAQSchema, generateToolSchema, generateBreadcrumbSchema, generateHowToSchema } from '@/lib/seo';
import { getToolSEO } from '@/lib/tools-seo-data';
import { LANG_CODES, buildCanonical } from '@/lib/i18n';
import ToolLayout from '@/components/ToolLayout';
import ToolRenderer from '@/components/ToolRenderer';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  // Generate ALL language × tool combos to prevent 404s on non-EN URLs.
  // With only 'en' generated, localized tool pages relied on dynamic
  // rendering which could fail or return 404s.
  const params = [];
  const enTools = getAllTools('en');
  for (const lang of LANG_CODES) {
    for (const tool of enTools) {
      if (lang === 'en') {
        params.push({ lang: 'en', category: tool.categoryId, tool: tool.slug });
      } else {
        params.push({ lang, category: tool.categoryId, tool: tool.slug });
      }
    }
  }
  return params;
}

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { lang, category, tool } = await params;
  const toolData = getTool(category, tool, lang);
  if (!toolData) return {};
  return generateToolMeta(toolData, toolData.category, lang);
}

// ΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉ

// ==========================================
// DYNAMIC CONTENT GENERATORS
// Pulls localized data from content JSONs
// ==========================================

function generateWhatIs(toolData, t, seoData) {
  return toolData.content?.whatIs || seoData?.whatIs || `${t.schema.howToDesc.replace('{toolName}', toolData.name).replace('{domain}', 'ilovetexts.com')} ${toolData.description}`;
}

function generateWhyChoose(toolData, t, seoData) {
  if (toolData.content?.whyChoose?.length > 0) return toolData.content.whyChoose;
  if (seoData?.whyChoose?.length > 0) return seoData.whyChoose;
  
  return [
    { icon: '🚀', title: t.trust.instantTitle, description: t.trust.instantDesc },
    { icon: '🔒', title: t.trust.privateTitle, description: t.trust.privateDesc },
    { icon: '💻', title: t.trust.freeTitle, description: t.trust.freeDesc }
  ];
}

function generateUseCases(toolData, category, seoData) {
  return toolData.content?.useCases?.length ? toolData.content.useCases : seoData?.useCases || [];
}

function generateFAQs(toolData, t, seoData) {
  if (toolData.content?.faqs?.length > 0) return toolData.content.faqs;
  if (seoData?.faqs?.length > 0) return seoData.faqs;
  
  const toolName = toolData.name;
  
  return [
    { question: t.ui.fallbackFaqQ?.replace('{toolName}', toolName) || `Is the ${toolName} free to use?`, answer: t.ui.fallbackFaqA || `Yes, it is 100% free with no limits.` },
    { question: t.ui.fallbackFaqQ2?.replace('{toolName}', toolName) || `Do you save my text when using ${toolName}?`, answer: t.ui.fallbackFaqA2 || `No, all processing happens locally in your browser. We never see or store your data.` }
  ];
}

function generateRelatedSearches(toolData, seoData) {
  return toolData.content?.relatedSearches?.length ? toolData.content.relatedSearches : seoData?.keywords || [];
}

function getSmartCrossLinks(categoryId, toolSlug, lang = 'en') {
  const allTools = getAllTools(lang);
  const otherTools = allTools.filter(t => t.categoryId !== categoryId);
  
  // Deterministic pseudo-random selection based on the tool's slug
  // This ensures the same tool always recommends the same 6 cross-links (stable for SEO),
  // but distributes the PageRank perfectly across all 120+ tools instead of just the first 6.
  let hash = 0;
  for (let i = 0; i < toolSlug.length; i++) {
    hash = ((hash << 5) - hash) + toolSlug.charCodeAt(i);
    hash |= 0; 
  }
  
  const seed = Math.abs(hash);
  const selected = [];
  const available = [...otherTools];
  
  for (let i = 0; i < 6; i++) {
    if (available.length === 0) break;
    const index = (seed + i * 17) % available.length;
    selected.push(available[index]);
    available.splice(index, 1);
  }
  
  return selected;
}

export default async function ToolPage({ params }) {
  const { lang, category: categoryId, tool } = await params;
  const toolData = getTool(categoryId, tool, lang);
  const t = (await import('@/lib/i18n')).getTranslations(lang);
  
  if (!toolData) {
    notFound();
  }

  const category = toolData.category;
  const seoData = getToolSEO(toolData.slug);
  const relatedTools = getRelatedTools(category.id, toolData.slug, lang, 12);
  const crossLinks = getCrossLinks(category.id, lang, 6);
  const smartCrossLinks = getSmartCrossLinks(category.id, toolData.slug, lang);

  // Generate all SEO content
  const whatIs = generateWhatIs(toolData, t, seoData);
  const whyChoose = generateWhyChoose(toolData, t, seoData);
  const useCases = generateUseCases(toolData, category, seoData);
  const faqs = generateFAQs(toolData, t, seoData);
  const relatedSearches = generateRelatedSearches(toolData, seoData);
  const seoSections = toolData.content?.seoSections || [];

  const howToSteps = toolData.content?.howToSteps?.length ? toolData.content.howToSteps : [
    {
      title: t.schema.step1Title,
      description: t.schema.step1Desc
    },
    {
      title: t.schema.step2Title,
      description: t.schema.step2Desc.replace('{toolName}', toolData.name)
    },
    {
      title: t.schema.step3Title,
      description: t.schema.step3Desc
    }
  ];

  // Generate all structured data schemas
  const faqSchema = generateFAQSchema(faqs);
  const toolSchema = generateToolSchema(toolData, category, t, lang);
  const howToSchema = generateHowToSchema(toolData, howToSteps, t);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.nav.home, url: buildCanonical(lang, '/') },
    { name: category.name, url: buildCanonical(lang, `/${category.id}`) },
    { name: toolData.name, url: buildCanonical(lang, `/${category.id}/${toolData.slug}`) }
  ]);

  // Deduplicate crossLinks
  const combinedCrossLinks = [];
  const seenSlugs = new Set();
  for (const item of [...smartCrossLinks, ...crossLinks]) {
    const key = `${item.categoryId || category.id}-${item.slug}`;
    if (!seenSlugs.has(key)) {
      seenSlugs.add(key);
      combinedCrossLinks.push(item);
    }
  }

  return (
    <>
      <script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script id="schema-tool" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script id="schema-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script id="schema-breadcrumbs" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout 
        tool={toolData} 
        category={category} 
        relatedTools={relatedTools}
        crossLinks={combinedCrossLinks.slice(0, 8)}
        faqs={faqs}
        howToSteps={howToSteps}
        whatIs={whatIs}
        whyChoose={whyChoose}
        useCases={useCases}
        seoSections={seoSections}
        relatedSearches={relatedSearches}
        allCategories={CATEGORIES.map(({ id, name, icon, color, tools }) => ({ id, name, icon, color, tools: tools.map(({ slug }) => ({ slug })) }))}
        lang={lang}
        t={t}
      >
        <ToolRenderer toolSlug={toolData.slug} categoryId={category.id} t={t} lang={lang} />
      </ToolLayout>
    </>
  );
}

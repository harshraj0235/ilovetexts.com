import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (path) => fs.readFileSync(path, 'utf8');

test('all supported locales are marked as indexable for tool pages', () => {
  const policy = read('lib/search-indexing.js');
  const i18n = read('lib/i18n.js');

  // Extract LANG_CODES from i18n.js
  const langMatch = i18n.match(/code:\s*'([a-z]{2})'/g) || [];
  const langCodes = langMatch.map(m => m.match(/'([a-z]{2})'/)[1]);

  // Extract INDEXABLE_TOOL_LOCALES from search-indexing.js
  const indexableMatch = policy.match(/INDEXABLE_TOOL_LOCALES\s*=\s*\[([^\]]*)\]/);
  assert.ok(indexableMatch, 'INDEXABLE_TOOL_LOCALES must exist in search-indexing.js');
  const indexable = indexableMatch[1].match(/'([a-z]{2})'/g).map(m => m.replace(/'/g, ''));

  // Every LANG_CODE must be in INDEXABLE_TOOL_LOCALES
  const missing = langCodes.filter(code => !indexable.includes(code));
  assert.equal(missing.length, 0,
    `These locales are in LANG_CODES but missing from INDEXABLE_TOOL_LOCALES: [${missing.join(', ')}]. ` +
    `This means their sitemaps will only contain the homepage URL, and Google will not discover their tool pages. ` +
    `Add them to INDEXABLE_TOOL_LOCALES in lib/search-indexing.js.`
  );
});


test('English-only editorial pages are gated to the English sitemap', () => {
  const sitemap = read('app/sitemap-api/[lang]/route.js');
  assert.match(sitemap, /if \(lang === 'en'\) \{[\s\S]*addUrl\('\/blog'/);
  assert.match(sitemap, /post\.lang === lang && isPublishedDate\(post\.date\)/);
});

test('LanguageTool clients use the same-origin validated proxy', () => {
  for (const file of ['GrammarChecker.jsx']) {
    const component = read(`components/tools/${file}`);
    assert.match(component, /const API_URL = '\/api\/language-check'/);
    assert.doesNotMatch(component, /const API_URL = 'https:\/\/api\.languagetoolplus\.com/);
    assert.match(component, /Your text has not been verified/);
  }
  const spelling = read('components/tools/SpellChecker.jsx');
  const punctuation = read('components/tools/PunctuationChecker.jsx');
  assert.match(spelling, /GrammarChecker/);
  assert.match(spelling, /mode="spelling"/);
  assert.match(punctuation, /GrammarChecker/);
  assert.match(punctuation, /mode="punctuation"/);
});

test('external browser APIs required by tools are allowed by CSP', () => {
  const config = read('next.config.mjs');
  assert.match(config, /connect-src[^\n]+https:\/\/api\.datamuse\.com/);
  assert.match(config, /connect-src[^\n]+https:\/\/inputtools\.google\.com/);
});

test('tool workspace does not create a nested main landmark', () => {
  const layout = read('components/ToolLayout.jsx');
  assert.doesNotMatch(layout, /<main id="tool-workspace"/);
  assert.match(layout, /<section id="tool-workspace"[^>]+aria-label=/);
});

test('restored Spanish word counter article is published and date-aligned', () => {
  const blog = read('app/[lang]/blog/page.js');
  const sitemap = read('app/sitemap-api/[lang]/route.js');
  // The sitemap is generated from the published BLOG_POSTS list, so a
  // published article can no longer be left out of it by accident.
  assert.match(sitemap, /BLOG_POSTS\.map\(/);
  assert.match(sitemap, /post\.lang === lang && isPublishedDate\(post\.date\)/);
  const articleBlock = blog.slice(blog.indexOf("slug: 'contador-palabras-online-gratis'"));
  assert.match(articleBlock.slice(0, 500), /date: '2026-09-14'/);
});

test('curated tool content reaches the rendered page instead of generic fallbacks', () => {
  const page = read('app/[lang]/[category]/[tool]/page.js');
  assert.match(page, /seoData\?\.whatIs/);
  assert.match(page, /seoData\?\.faqs/);
  assert.match(page, /seoData\?\.useCases/);
  assert.match(page, /seoData\?\.keywords/);
});

test('editor-reviewed long-tail sections reach tool pages', () => {
  const page = read('app/[lang]/[category]/[tool]/page.js');
  const layout = read('components/ToolLayout.jsx');
  const content = JSON.parse(read('locales/content/en.json'));
  const flipbook = content.tools['flipbook-maker'];

  assert.match(page, /const seoSections = toolData\.content\?\.seoSections \|\| \[\]/);
  assert.match(page, /seoSections=\{seoSections\}/);
  assert.match(layout, /seoSections\.map/);
  assert.match(flipbook.metaTitle, /Flipsnack Alternative/);
  assert.match(flipbook.keywords, /PDF flipbook maker for WordPress/i);
  assert.ok(flipbook.seoSections.length >= 4);
  assert.match(JSON.stringify(flipbook), /not affiliated with or endorsed by Flipsnack/i);
});

test('grammar checker exposes honest limits, multilingual controls, and advanced review actions', () => {
  const component = read('components/tools/GrammarChecker.jsx');
  const route = read('app/api/language-check/route.js');
  const content = JSON.parse(read('locales/content/en.json')).tools['grammar-checker'];

  assert.match(component, /Check language/);
  assert.match(component, /applyAllFixes/);
  assert.match(component, /issueFilter/);
  assert.match(component, /Download checked text/);
  assert.match(component, /Text is sent securely to LanguageTool/);
  assert.match(route, /const text = String\(formData\.get\('text'\) \|\| ''\);/);
  assert.match(content.metaDescription, /20,000 characters/);
  assert.ok(content.seoSections.length >= 3);
  assert.doesNotMatch(JSON.stringify(content), /unlimited words/i);
});

test('spell checker reuses advanced editor but returns spelling findings only', () => {
  const shared = read('components/tools/GrammarChecker.jsx');
  const spelling = read('components/tools/SpellChecker.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['spell-checker'];

  assert.match(spelling, /mode="spelling"/);
  assert.match(shared, /mode === 'spelling'/);
  assert.match(shared, /issueType === 'misspelling'/);
  assert.match(content.metaDescription, /US or UK English/);
  assert.ok(content.seoSections.length >= 3);
  assert.doesNotMatch(JSON.stringify(content), /unlimited text/i);
  assert.doesNotMatch(JSON.stringify(content), /100% Private/i);
});

test('punctuation checker isolates typography findings in the advanced editor', () => {
  const shared = read('components/tools/GrammarChecker.jsx');
  const punctuation = read('components/tools/PunctuationChecker.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['punctuation-checker'];

  assert.match(punctuation, /mode="punctuation"/);
  assert.match(shared, /\['PUNCTUATION', 'TYPOGRAPHY'\]/);
  assert.match(shared, /Check Punctuation/);
  assert.match(content.keywords, /comma splice checker online/);
  assert.ok(content.seoSections.length >= 3);
  assert.doesNotMatch(JSON.stringify(content), /no word limits/i);
  assert.doesNotMatch(JSON.stringify(content), /completely anonymously/i);
});

test('online typing tool autosaves locally and exposes focused writing controls', () => {
  const component = read('components/tools/OnlineTypingTool.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['online-typing-tool'];

  assert.match(component, /localStorage\.setItem/);
  assert.match(component, /Focus mode/);
  assert.match(component, /replaceNext/);
  assert.match(component, /Word goal/);
  assert.match(component, /body\.textContent = text/);
  assert.match(content.metaTitle, /Autosave and Transliteration/);
  assert.ok(content.seoSections.length >= 3);
});

test('rhyming dictionary supports near rhymes, meter filters, and a writing shortlist', () => {
  const component = read('components/tools/RhymingDictionary.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['rhyming-dictionary'];

  assert.match(component, /rel_nry/);
  assert.match(component, /syllableFilter/);
  assert.match(component, /savedRhymes/);
  assert.match(component, /SpeechSynthesisUtterance/);
  assert.match(content.metaTitle, /Perfect and Near Rhymes/);
  assert.ok(content.seoSections.length >= 3);
});

test('anagram generator validates exact letters and offers filtered shortlists', () => {
  const component = read('components/tools/AnagramGenerator.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['anagram-generator'];

  assert.match(component, /replace\(\/\[\^a-z\]\/g, ''\)/);
  assert.match(component, /startsWith/);
  assert.match(component, /selected/);
  assert.match(component, /copyResults/);
  assert.match(component, /Dictionary lookup uses Datamuse/);
  assert.match(content.metaTitle, /Exact Letter Anagram Solver/);
  assert.ok(content.seoSections.length >= 3);
  assert.doesNotMatch(JSON.stringify(content), /100% Offline/i);
  assert.doesNotMatch(JSON.stringify(content), /all possible permutations/i);
});

test('five-letter finder handles position clues, repeats, and spoiler-safe shortlists', () => {
  const component = read('components/tools/WordleFinder.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['wordle-word-finder'];

  assert.match(component, /yellowLetters\.some/);
  assert.match(component, /requiredCounts/);
  assert.match(component, /ignoredGreys/);
  assert.match(component, /positionConflicts/);
  assert.match(component, /copyResults/);
  assert.match(component, /never reveals or stores a daily answer/);
  assert.match(content.metaDescription, /repeated letters/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(JSON.stringify(content), /not the official Wordle/i);
  assert.doesNotMatch(JSON.stringify(content), /Find the answer instantly/i);
});

test('thesis builder creates editable, essay-specific drafts without false guarantees', () => {
  const component = read('components/tools/ThesisGenerator.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['thesis-statement-generator'];

  assert.match(component, /argumentative/);
  assert.match(component, /analytical/);
  assert.match(component, /expository/);
  assert.match(component, /counterargument/);
  assert.match(component, /updateDraft/);
  assert.match(component, /Your text stays in this browser/);
  assert.match(component, /Before submitting, ask:/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaDescription, /processed in your browser/);
  assert.doesNotMatch(JSON.stringify(content), /perfect thesis/i);
  assert.doesNotMatch(JSON.stringify(content), /guarantee a strong thesis/i);
});

test('essay outliner provides editable evidence planning and exact word budgets', () => {
  const component = read('components/tools/EssayOutliner.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['essay-outliner'];

  assert.match(component, /allocateWords/);
  assert.match(component, /comparison/);
  assert.match(component, /includeCounter/);
  assert.match(component, /updateItem/);
  assert.match(component, /moveSection/);
  assert.match(component, /downloadOutline/);
  assert.match(component, /never invents research, quotations, or citations/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaDescription, /300–10,000-word/);
  assert.doesNotMatch(JSON.stringify(content), /perfectly structured/i);
});

test('direct text comparison separates transparent metrics from plagiarism judgment', () => {
  const component = read('components/tools/PlagiarismChecker.jsx');
  const engine = read('lib/text-similarity.js');
  const content = JSON.parse(read('locales/content/en.json')).tools['plagiarism-checker'];

  assert.match(engine, /jaccardScore/);
  assert.match(engine, /cosineScore/);
  assert.match(engine, /draftPhraseCoverage/);
  assert.match(component, /phraseSize/);
  assert.match(component, /downloadReport/);
  assert.match(component, /not a plagiarism verdict/i);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaDescription, /3–8-word phrase coverage/);
  assert.doesNotMatch(JSON.stringify(content), /score above 30%/i);
  assert.doesNotMatch(JSON.stringify(content), /detect heavy paraphrasing/i);
  assert.doesNotMatch(JSON.stringify(content), /any length/i);
});

test('passive voice tool uses confidence-aware detection and guided rewrites', () => {
  const component = read('components/tools/VoiceConverter.jsx');
  const engine = read('lib/voice-analysis.js');
  const content = JSON.parse(read('locales/content/en.json')).tools['active-passive-converter'];

  assert.match(engine, /STATIVE_PARTICIPLES/);
  assert.match(engine, /trySimplePastRewrite/);
  assert.match(component, /Keep the original sentence intentionally/);
  assert.match(component, /Automatic rewrite limit/);
  assert.match(component, /const LIMIT = 30000/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaDescription, /ambiguous participles/);
  assert.doesNotMatch(JSON.stringify(content), /instantly rewrite/i);
  assert.doesNotMatch(JSON.stringify(content), /no word limits/i);
});

test('transition finder teaches logical function, placement, and punctuation', () => {
  const component = read('components/tools/TransitionGenerator.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['transition-word-generator'];

  assert.match(component, /clarification/);
  assert.match(component, /comparison/);
  assert.match(component, /register/);
  assert.match(component, /placement/);
  assert.match(component, /toggleSaved/);
  assert.match(component, /LANGUAGE_NAMES/);
  assert.match(component, /cannot create logic that is missing/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaDescription, /nine English categories/);
  assert.doesNotMatch(JSON.stringify(content), /perfect linking words/i);
  assert.doesNotMatch(JSON.stringify(content), /Instantly upgrade choppy writing/i);
});

test('word counter measures selections and uses adjustable timing without fake SEO promises', () => {
  const component = read('components/tools/WordCounter.jsx');
  const engine = read('lib/text-processors.js');
  const content = JSON.parse(read('locales/content/en.json')).tools['word-counting-tools'];

  assert.match(component, /Selected:/);
  assert.match(component, /Reading speed:/);
  assert.match(component, /Speaking speed:/);
  assert.match(component, /Estimated pages/);
  assert.match(engine, /normalizeWordsPerMinute/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaTitle, /Word Counter & Character Counter/);
  assert.match(JSON.stringify(content), /not an SEO score/i);
  assert.doesNotMatch(JSON.stringify(content), /most comprehensive/i);
  assert.doesNotMatch(JSON.stringify(content), /optimal keyword/i);
});

test('uppercase converter protects tokens and explains locale-aware casing', () => {
  const component = read('components/tools/UppercaseConverter.jsx');
  const engine = read('lib/case-conversion.js');
  const route = read('app/[lang]/[category]/[tool]/page.js') + read('components/ToolRenderer.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools.uppercase;

  assert.match(route, /<UppercaseConverter lang=\{lang\}/);
  assert.match(component, /Keep URLs unchanged/);
  assert.match(component, /language rules<select/);
  assert.match(component, /const LIMIT = 250000/);
  assert.match(engine, /toLocaleUpperCase/);
  assert.match(engine, /preserveEmails/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaTitle, /Uppercase Converter/);
  assert.doesNotMatch(JSON.stringify(content), /powerful free online tool/i);
  assert.doesNotMatch(JSON.stringify(content), /zero delays/i);
});

test('lowercase converter uses the shared locale-aware studio with dedicated guidance', () => {
  const component = read('components/tools/UppercaseConverter.jsx');
  const engine = read('lib/case-conversion.js');
  const route = read('app/[lang]/[category]/[tool]/page.js') + read('components/ToolRenderer.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools.lowercase;

  assert.match(route, /mode="lowercase"/);
  assert.match(component, /Turn capital letters into lowercase/);
  assert.match(component, /data-case-mode/);
  assert.match(engine, /toLocaleLowerCase/);
  assert.match(engine, /convertToLowercase/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaTitle, /Lowercase Converter/);
  assert.match(JSON.stringify(content), /dotted-I/i);
  assert.doesNotMatch(JSON.stringify(content), /fixes it in seconds/i);
});

test('title case converter compares styles and protects intentional capitalization', () => {
  const component = read('components/tools/TitleCaseConverter.jsx');
  const engine = read('lib/case-conversion.js');
  const route = read('app/[lang]/[category]/[tool]/page.js') + read('components/ToolRenderer.jsx');
  const content = JSON.parse(read('locales/content/en.json')).tools['title-case'];

  assert.match(route, /<TitleCaseConverter lang=\{lang\}/);
  assert.match(component, /Style comparison/);
  assert.match(component, /Preserve ALL-CAPS acronyms/);
  assert.match(component, /Protected words/);
  assert.match(engine, /convertToTitleCase/);
  assert.match(engine, /capitalizeNext/);
  assert.ok(content.seoSections.length >= 3);
  assert.match(content.metaTitle, /AP, APA, Chicago & MLA/);
  assert.match(JSON.stringify(content), /rule-based approximations/i);
  assert.doesNotMatch(JSON.stringify(content), /perfectly formatted/i);
});

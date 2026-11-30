// ═══════════════════════════════════════════════════════
// ilovetexts.com — Tools Configuration
// All tool metadata, SEO data, and category definitions
// ═══════════════════════════════════════════════════════

import enContent from '@/locales/content/en.json';
import hiContent from '@/locales/content/hi.json';
import esContent from '@/locales/content/es.json';
import ptContent from '@/locales/content/pt.json';
import deContent from '@/locales/content/de.json';
import idContent from '@/locales/content/id.json';

const localeContents = {
  en: enContent,
  hi: hiContent,
  es: esContent,
  pt: ptContent,
  de: deContent,
  id: idContent
};

export const SITE = {
  name: 'ilovetexts',
  domain: 'ilovetexts.com',
  url: 'https://ilovetexts.com',
  tagline: 'Free Online Text Tools — Fast, Private & No Signup',
  description: 'Every text tool you need in one place. Convert, format, clean, encode, and analyze text online for free. Your text never leaves your browser.',
};

export const CATEGORIES = [
  {
    id: 'writing-grammar-tools',
    name: 'Writing & Grammar Tools',
    description: 'Check grammar, spelling, punctuation, rewrite sentences, and analyze tone. Perfect for students and writers.',
    icon: '✍️',
    color: '#f43f5e',
    tools: [
      { slug: 'grammar-checker', name: 'Grammar Checker', description: 'Free grammar and spelling checker', icon: '✅', keywords: 'free grammar checker online no signup' },
      { slug: 'spell-checker', name: 'Spell Checker', description: 'Free online spell checker for essays and text', icon: '📝', keywords: 'spell checker online free for essays' },
      { slug: 'punctuation-checker', name: 'Punctuation Checker', description: 'Free online punctuation checker to fix commas and periods', icon: '✍🏼', keywords: 'free online punctuation checker no signup fix commas' },
      { slug: 'online-typing-tool', name: 'Online Typing Tool', description: 'Type phonetically in 20+ languages using English keyboard', icon: '⌨️', keywords: 'online typing tool phonetic transliteration keyboard hindi arabic russian gujarati marathi bengali english to hindi typing tool free online' },
      { slug: 'rhyming-dictionary', name: 'Rhyming Dictionary', description: 'Find words that rhyme with your word', icon: '📝', keywords: 'find words that rhyme with my word online, rhyming dictionary free' },
      { slug: 'anagram-generator', name: 'Anagram Generator', description: 'Generate anagrams and word permutations', icon: '🔀', keywords: 'anagram solver make words from letters, anagram generator free' },
      { slug: 'wordle-word-finder', name: 'Wordle Word Finder', description: 'Find 5-letter words to solve Wordle puzzles', icon: '🟩', keywords: 'wordle word finder 5 letters, cheat wordle today, wordle solver free' },
      { slug: 'thesis-statement-generator', name: 'Thesis Statement Generator', description: 'Generate a strong thesis statement for your essay', icon: '🎓', keywords: 'thesis statement generator free, essay thesis maker, write my thesis statement' },
      { slug: 'essay-outliner', name: 'Essay Outliner', description: 'Generate a structured outline for your essay instantly', icon: '📋', keywords: 'free essay outline generator structure maker, how to outline an essay' },
      { slug: 'plagiarism-checker', name: 'Plagiarism Checker', description: 'Compare two texts for similarity and plagiarism', icon: '🕵️', keywords: 'free plagiarism checker compare two texts, text similarity checker online' },
      { slug: 'active-passive-converter', name: 'Active/Passive Converter', description: 'Detect and convert sentences between active and passive voice', icon: '🔄', keywords: 'convert active to passive voice sentence online, passive to active voice converter free online' },
      { slug: 'transition-word-generator', name: 'Transition Word Generator', description: 'Find the perfect transition words for essays and articles', icon: '🔗', keywords: 'transition word generator for essays, connecting words list, linking words for writing' },
    ],
  },
  {
    id: 'text-case-converter',
    name: 'Text Case Converter',
    description: 'Convert text between uppercase, lowercase, title case, camelCase, snake_case and more. Instant, free, no signup.',
    icon: '🔤',
    color: '#6366f1',
    tools: [
      { slug: 'uppercase', name: 'Uppercase Converter', description: 'Change any text to ALL CAPS instantly', icon: '⬆️', keywords: 'convert text to uppercase online, make all letters capital generator, change to all caps online free' },
      { slug: 'lowercase', name: 'Lowercase Converter', description: 'Change capital letters to lowercase instantly', icon: '⬇️', keywords: 'convert uppercase to lowercase online, small letters text generator, make all letters lowercase free' },
      { slug: 'title-case', name: 'Title Case Converter', description: 'Format your essay titles and headlines correctly', icon: '📝', keywords: 'title case converter online free, AP style headline capitalization, APA style title case generator' },
      { slug: 'sentence-case', name: 'Sentence Case Converter', description: 'Fix broken capitalization by converting text to Sentence case', icon: '✏️', keywords: 'sentence case converter online free, capitalize first letter of sentence, fix capitalization errors in text' },
      { slug: 'camel-case', name: 'camelCase Converter', description: 'Convert any text, spaced string, or snake_case variable into camelCase instantly', icon: '🐪', keywords: 'convert text to camelCase online, string to camelCase generator, camel case variable formatter' },
      { slug: 'snake-case', name: 'snake_case Converter', description: 'Convert spaced text or camelCase into snake_case instantly', icon: '🐍', keywords: 'convert text to snake_case online free, string to snake case generator, replace spaces with underscores tool' },
      { slug: 'kebab-case', name: 'kebab-case Converter', description: 'Convert text to kebab-case', icon: '🥙', keywords: 'convert string to kebab-case for URLs' },
      { slug: 'alternating-case', name: 'Alternating Case', description: 'Convert your text to alternating uppercase and lowercase letters instantly', icon: '🔀', keywords: 'alternating case text generator, capital and lowercase letter maker, sarcasm text generator online' },
      { slug: 'toggle-case', name: 'Toggle / Inverse Case', description: 'Instantly swap the capitalization of your text', icon: '🔃', keywords: 'toggle case text converter, swap uppercase and lowercase letters, inverse case generator online free' },
      { slug: 'constant-case', name: 'CONSTANT_CASE Converter', description: 'Convert to CONSTANT_CASE', icon: '📌', keywords: 'convert text to constant case programming' },
      { slug: 'mocking-case', name: 'mOcKiNg cAsE Generator', description: 'Convert text to aLtErNaTiNg mocking meme case', icon: '🤪', keywords: 'spongebob mocking text generator online copy paste alternate case' },
      { slug: 'cursive-text-generator', name: 'Cursive Text Generator', description: 'Convert text to beautiful cursive letters', icon: '✍️', keywords: 'cursive text generator copy and paste letters' },
      { slug: 'strikethrough-text', name: 'Strikethrough Text', description: 'Cross out your text with strikethrough characters', icon: 's̶', keywords: 'strikethrough text generator cross out text' },
      { slug: 'underline-text-generator', name: 'Underline Text Generator', description: 'Add an underline to your text automatically', icon: 'u̲', keywords: 'underline text generator copy paste online' },
      { slug: 'bubble-text-generator', name: 'Bubble Text Generator', description: 'Convert text to encircled bubble letters', icon: 'Ⓞ', keywords: 'bubble letters text generator circle text' },
      { slug: 'square-text-generator', name: 'Square Text Generator', description: 'Convert text to square-boxed letters', icon: '🔲', keywords: 'square box text generator copy paste' },
      { slug: 'mirror-text-generator', name: 'Mirror Text Generator', description: 'Flip your text backwards and upside down', icon: '🪞', keywords: 'mirror text generator backwards flipped text' },
      { slug: 'invisible-text-generator', name: 'Invisible Text Generator', description: 'Generate blank/invisible space characters', icon: '👻', keywords: 'invisible character blank space copy paste' },
      { slug: 'demonic-cursed-text', name: 'Demonic / Cursed Text', description: 'Generate glitchy, cursed Zalgo text', icon: '😈', keywords: 'cursed text generator scary creepy letters' },
      { slug: 'small-text-generator', name: 'Small Text Generator', description: 'Convert text to tiny superscript/subscript letters', icon: 'ᵃ', keywords: 'tiny text generator superscript subscript letters' },
    ],
  },
  {
    id: 'word-counting-tools',
    name: 'Word Counter & Analyzer',
    description: 'Count words, characters, sentences, and paragraphs. Check readability, keyword density, and more.',
    icon: '🔢',
    color: '#8b5cf6',
    tools: [
      { slug: 'word-counter', name: 'Word Counter & Text Analyzer', description: 'Count words, characters, sentences, and paragraphs instantly', icon: '📊', keywords: 'word counter online free, how many words in my essay, character counter for instagram' },
      { slug: 'character-counter', name: 'Character Counter', description: 'Count characters with and without spaces', icon: '🔠', keywords: 'character counter online free, count characters with spaces, twitter character limit checker' },
      { slug: 'syllable-counter', name: 'Syllable Counter', description: 'Count the number of syllables in a word, sentence, or entire essay instantly', icon: '🗣️', keywords: 'syllable counter online free, how many syllables in a word, count syllables in text' },
      { slug: 'sentence-counter', name: 'Sentence Counter', description: 'Count the number of sentences in your text instantly', icon: '📏', keywords: 'sentence counter online free, count sentences in paragraph, how many sentences in my essay' },
      { slug: 'paragraph-counter', name: 'Paragraph Counter', description: 'Count the number of paragraphs in your essay, article, or document instantly', icon: '📃', keywords: 'paragraph counter online free, count paragraphs in text, how many paragraphs is 500 words' },
      { slug: 'line-counter', name: 'Line Counter', description: 'Count the number of lines in a text file, code snippet, or document', icon: '📋', keywords: 'line counter online free, count lines of code online, how many lines in text file' },
      { slug: 'word-frequency', name: 'Word Frequency Counter', description: 'Find the most frequently used words and phrases in your text', icon: '📈', keywords: 'word frequency counter online, find most used words in text, repeated word checker' },
      { slug: 'reading-time', name: 'Reading Time Calculator', description: 'Calculate the exact reading time of your article, blog post, or book chapter', icon: '⏱️', keywords: 'reading time calculator online, how long to read my article, blog post read time estimator' },
      { slug: 'speaking-time', name: 'Speaking Time Calculator', description: 'Calculate how long it will take to read your speech, script, or presentation out loud', icon: '🎤', keywords: 'speaking time calculator online, how long is a 1000 word speech, presentation length estimator' },
      { slug: 'readability-score', name: 'Readability Score', description: 'Check the reading level of your text using Flesch-Kincaid, Gunning Fog, and SMOG indexes', icon: '📖', keywords: 'readability score checker free, flesch kincaid grade level test, reading difficulty calculator' },
      { slug: 'keyword-density', name: 'Keyword Density Checker', description: 'Analyze the keyword density of your content for SEO', icon: '🎯', keywords: 'keyword density checker free, seo text analyzer tool, check keyword stuffing online' },
      { slug: 'text-summarizer', name: 'Text Summarizer & Extractor', description: 'Automatically summarize long articles, essays, and text into key sentences', icon: '📝', keywords: 'text summarizer online free, summarize long article instantly, essay summary generator' },
    ],
  },
  {
    id: 'text-cleaner',
    name: 'Text Cleaner & Manipulation',
    description: 'Remove line breaks, extra spaces, duplicate lines. Sort, reverse, and manipulate text easily.',
    icon: '🧹',
    color: '#ec4899',
    tools: [
      { slug: 'remove-line-breaks', name: 'Remove Line Breaks', description: 'Remove line breaks, convert to <br> tags, and fix broken PDF capitalization', icon: '↩️', keywords: 'remove line breaks from pdf text online free, convert line breaks to spaces, replace line breaks with br tags' },
      { slug: 'remove-extra-spaces', name: 'Remove Extra Spaces', description: 'Remove extra whitespace', icon: '⬜', keywords: 'remove extra spaces between words online' },
      { slug: 'remove-duplicate-lines', name: 'Remove Duplicate Lines', description: 'Remove duplicate lines from text, lists, or code', icon: '🚫', keywords: 'remove duplicate lines from text online free, delete duplicate words in list, filter duplicate rows online' },
      { slug: 'remove-empty-lines', name: 'Remove Empty Lines', description: 'Remove blank lines, empty rows, and whitespace-only lines from text instantly', icon: '🗑️', keywords: 'remove empty lines from text online free, delete blank lines online tool, remove whitespace lines online' },
      { slug: 'remove-whitespace', name: 'Remove All Whitespace', description: 'Remove all spaces, tabs, and whitespace characters from text', icon: '✂️', keywords: 'remove all whitespace from text online free, delete spaces between words online, strip spaces from string online' },
      { slug: 'add-line-numbers', name: 'Add Line Numbers', description: 'Add sequential line numbers to text or code', icon: '🔢', keywords: 'add line numbers to text online free, number lines of code online, prepend numbers to list items' },
      { slug: 'add-prefix-suffix', name: 'Add Prefix / Suffix', description: 'Add text, characters, or quotes to the beginning (prefix) and end (suffix) of every line', icon: '➕', keywords: 'add prefix and suffix to text online, add quotes to every line in list, append text to end of line online' },
      { slug: 'sort-lines', name: 'Sort Lines', description: 'Sort text lines alphabetically (A-Z, Z-A), by length, or case-sensitive', icon: '🔤', keywords: 'alphabetize list online free, sort lines of text alphabetically, sort list by length online' },
      { slug: 'reverse-text', name: 'Reverse Text', description: 'Reverse the characters or words in your text instantly', icon: '🔄', keywords: 'reverse text online free, backwards text generator, flip text upside down online' },
      { slug: 'reverse-lines', name: 'Reverse Lines Order', description: 'Reverse the order of lines in a list', icon: '↕️', keywords: 'reverse list order online free, flip list upside down, reverse lines of text tool' },
    ],
  },
  {
    id: 'text-encoder-decoder',
    name: 'Text Encoder & Decoder',
    description: 'Encode and decode text in Base64, URL, HTML, Binary, Hex, ASCII, Morse code and more.',
    icon: '🔐',
    color: '#f59e0b',
    tools: [
      { slug: 'base64-encode-decode', name: 'Base64 Encode / Decode', description: 'Encode text, images, and files to Base64 format or decode Base64 strings back to text', icon: '🔑', keywords: 'base64 encode decode online free, convert file to base64 string, base64 url safe encoder' },
      { slug: 'url-encode-decode', name: 'URL Encode / Decode', description: 'Encode or decode URLs and query string parameters instantly', icon: '🔗', keywords: 'url encode decode online free, encodeuri component online, decode url parameters free' },
      { slug: 'html-encode-decode', name: 'HTML Encode / Decode', description: 'Encode special characters into safe HTML entities (like &amp; and &lt;) or decode entities back into readable text', icon: '🏷️', keywords: 'html encode decode online free, convert text to html entities, decode html special characters' },
      { slug: 'binary-text', name: 'Binary ↔ Text', description: 'Translate binary code (0s and 1s) to text, or convert text into binary', icon: '💻', keywords: 'binary to text translator online, convert binary code to english, text to binary converter free' },
      { slug: 'hex-text', name: 'Hex ↔ Text', description: 'Convert hexadecimal (hex) strings into readable text, or translate text into hex code', icon: '🔢', keywords: 'hex to text converter online, hexadecimal translator free, convert text to hex code' },
      { slug: 'octal-text', name: 'Octal ↔ Text', description: 'Convert octal numerical values into readable text or translate text into octal code instantly', icon: '🔟', keywords: 'octal to text converter online, base 8 number translator, convert octal to string' },
      { slug: 'ascii-text', name: 'ASCII ↔ Text', description: 'Translate ASCII code numbers into readable text or convert text into ASCII values', icon: '🅰️', keywords: 'ascii to text converter online, ascii code translator free, convert text to ascii numbers' },
      { slug: 'rot13', name: 'ROT13 Encoder / Decoder', description: 'Encrypt or decrypt text using the classic ROT13 (Rotate by 13 places) substitution cipher', icon: '🔄', keywords: 'rot13 encoder decoder online free, caesar cipher translator, rot13 decryption tool' },
      { slug: 'utf8-encode-decode', name: 'UTF-8 Encode / Decode', description: 'Encode text into UTF-8 byte arrays or decode UTF-8 hex/decimal values back into text', icon: '🌐', keywords: 'utf8 encode decode online free, convert text to utf 8 bytes, unicode hex decoder' },
      { slug: 'morse-code', name: 'Morse Code Translator', description: 'Translate text to Morse code or decode dots and dashes back to English', icon: '📡', keywords: 'morse code translator online, text to dots and dashes, morse code decoder with audio' },
      { slug: 'braille-translator', name: 'Braille Translator', description: 'Translate standard text into Braille unicode characters instantly', icon: '⠃', keywords: 'braille translator online free, convert text to braille unicode, braille generator from english' },
      { slug: 'sign-language-translator', name: 'Sign Language Translator', description: 'Translate text into American Sign Language (ASL) finger-spelling using hand emojis', icon: '🤟', keywords: 'sign language translator online, text to asl hand emojis, finger spelling translator free' },
      { slug: 'nato-phonetic-translator', name: 'NATO Phonetic Translator', description: 'Convert text into the NATO phonetic alphabet (Alpha, Bravo, Charlie) instantly', icon: '✈️', keywords: 'nato phonetic alphabet translator, spell out words with military alphabet, aviation spelling converter free' },
      { slug: 'wingdings-translator', name: 'Wingdings Translator', description: 'Translate regular text into the classic Wingdings symbol font instantly', icon: '🖳', keywords: 'wingdings translator online free, convert text to wingdings symbols, secret symbol font generator' },
    ],
  },
  {
    id: 'code-formatter',
    name: 'Code Formatter & Beautifier',
    description: 'Format, beautify, minify, and validate JSON, XML, SQL, HTML, CSS, and JavaScript code online.',
    icon: '💻',
    color: '#10b981',
    tools: [
      { slug: 'json-formatter', name: 'JSON Formatter', description: 'Format, beautify, and validate your JSON data instantly', icon: '📋', keywords: 'json formatter online free, beautify json code, prettify json string' },
      { slug: 'json-validator', name: 'JSON Validator', description: 'Validate your JSON code instantly', icon: '✅', keywords: 'json validator online free, check json syntax errors, find missing comma in json' },
      { slug: 'json-minifier', name: 'JSON Minifier', description: 'Minify JSON by instantly removing all whitespace, tabs, and line breaks', icon: '📦', keywords: 'json minifier online free, compress json payload, remove whitespace from json' },
      { slug: 'xml-formatter', name: 'XML Formatter', description: 'Format and beautify messy XML code instantly', icon: '📄', keywords: 'xml formatter online free, beautify xml code, pretty print xml string' },
      { slug: 'sql-formatter', name: 'SQL Formatter', description: 'Format messy SQL queries instantly', icon: '🗃️', keywords: 'sql formatter online free, beautify sql queries, pretty print sql statements' },
      { slug: 'html-formatter', name: 'HTML Formatter', description: 'Format messy HTML code instantly', icon: '🌐', keywords: 'html formatter online free, beautify html code, prettify html tags' },
      { slug: 'css-formatter', name: 'CSS Formatter', description: 'Format and beautify CSS code instantly', icon: '🎨', keywords: 'css formatter online free, beautify css code, pretty print css stylesheet' },
      { slug: 'css-minifier', name: 'CSS Minifier', description: 'Minify CSS code to optimize your website load speed', icon: '🗜️', keywords: 'css minifier online free, compress css code, remove whitespace from css' },
      { slug: 'js-formatter', name: 'JavaScript Formatter', description: 'Format messy JavaScript code instantly', icon: '⚡', keywords: 'javascript formatter online free, beautify js code, pretty print javascript' },
      { slug: 'js-minifier', name: 'JavaScript Minifier', description: 'Minify JavaScript code for production', icon: '📦', keywords: 'javascript minifier online free, compress js code, remove whitespace from js' },
      { slug: 'json-to-typescript', name: 'JSON to TypeScript Interfaces', description: 'Convert any JSON payload into perfectly typed TypeScript interfaces and types instantly', icon: '📘', keywords: 'json to typescript converter online free, generate ts interface from json, json to ts types tool' },
      { slug: 'math-equation-latex', name: 'Math Equation Formatter', description: 'Format messy math text into beautiful LaTeX equations instantly', icon: '🧮', keywords: 'math equation formatter online, convert math text to latex, latex equation generator' },
      { slug: 'rpg-stat-block-formatter', name: 'RPG Stat Block Formatter', description: 'Format raw text into beautiful D&D 5e RPG stat blocks instantly', icon: '🐉', keywords: 'dnd 5e stat block generator online, rpg stat block formatter free, dungeons and dragons monster sheet maker' },
    ],
  },
  {
    id: 'text-converter',
    name: 'Text Converter',
    description: 'Convert text to HTML, Markdown, CSV, JSON, PDF and more formats. Fast and free.',
    icon: '🔄',
    color: '#3b82f6',
    tools: [
      { slug: 'text-to-html', name: 'Text to HTML', description: 'Convert plain text to HTML', icon: '🌐', keywords: 'convert plain text to html online free' },
      { slug: 'html-to-text', name: 'HTML to Text', description: 'Strip HTML tags from text', icon: '📝', keywords: 'strip html tags from text online free' },
      { slug: 'markdown-to-html', name: 'Markdown to HTML', description: 'Convert Markdown to HTML', icon: '⬇️', keywords: 'convert markdown to html preview online' },
      { slug: 'html-to-markdown', name: 'HTML to Markdown', description: 'Convert HTML code to Markdown', icon: '🏗️', keywords: 'convert html code to markdown text online' },
      { slug: 'csv-to-json', name: 'CSV to JSON', description: 'Convert CSV data to JSON', icon: '📊', keywords: 'csv to json converter online free' },
      { slug: 'json-to-csv', name: 'JSON to CSV', description: 'Convert JSON array to CSV', icon: '📈', keywords: 'convert json to csv online free download' },
      { slug: 'tsv-to-csv', name: 'TSV to CSV', description: 'Convert tab-separated to comma-separated', icon: '📋', keywords: 'convert tsv to csv online free tool' },
      { slug: 'csv-to-html-table', name: 'CSV to HTML Table', description: 'Convert CSV data to HTML table code', icon: '🕸️', keywords: 'convert csv data to html table code' },
      { slug: 'json-to-xml', name: 'JSON to XML', description: 'Convert JSON to XML format', icon: '🔀', keywords: 'convert json to xml format online' },
      { slug: 'xml-to-json', name: 'XML to JSON', description: 'Convert XML to JSON format', icon: '🔁', keywords: 'xml to json converter online free' },
      { slug: 'yaml-to-xml', name: 'YAML to XML', description: 'Convert YAML to XML format', icon: '🧩', keywords: 'yaml to xml converter free tool online' },
      { slug: 'yaml-to-json', name: 'YAML to JSON', description: 'Convert YAML to JSON format', icon: '📄', keywords: 'yaml to json converter online free' },
      { slug: 'json-to-yaml', name: 'JSON to YAML', description: 'Convert JSON to YAML format', icon: '📃', keywords: 'json to yaml converter online' },
      { slug: 'toml-to-json', name: 'TOML to JSON', description: 'Convert TOML config to JSON', icon: '⚙️', keywords: 'convert toml file to json online' },
      { slug: 'json-to-toml', name: 'JSON to TOML', description: 'Convert JSON to TOML format', icon: '🔧', keywords: 'json to toml converter online free' },
      { slug: 'html-table-to-csv', name: 'HTML Table to CSV', description: 'Extract and convert HTML tables to CSV format', icon: '🧮', keywords: 'html table to csv converter extractor online free' },
      { slug: 'prompt-minifier', name: 'LLM Prompt Minifier', description: 'Minify text to save API tokens for ChatGPT', icon: '🤖', keywords: 'llm prompt minifier save tokens chatgpt prompt shortener' },
      { slug: 'caption-formatter', name: 'TikTok Caption Formatter', description: 'Format text chunks for video captions', icon: '📱', keywords: 'tiktok caption formatter youtube shorts script chunks' },
      { slug: 'json-to-markdown', name: 'JSON to Markdown Table', description: 'Convert JSON data to a Notion/Markdown table', icon: '📝', keywords: 'json to markdown table converter notion paste' },
    ],
  },
  {
    id: 'text-extractor',
    name: 'Text Extractor & Parser',
    description: 'Extract emails, URLs, numbers, and phone numbers from text. Parse and filter data instantly.',
    icon: '🔍',
    color: '#8b5cf6',
    tools: [
      { slug: 'extract-emails', name: 'Extract Emails', description: 'Extract all email addresses from any text, PDF, or document — auto-detects Gmail, Outlook, Yahoo. Group by domain, validate format, export CSV/TXT/JSON. 100% private, no signup.', icon: '📧', keywords: 'extract email addresses from text online free, email extractor from document pdf free, pull emails from text no signup, bulk email extractor paste text online, extract emails from webpage free browser tool, email scraper from text csv download' },
      { slug: 'extract-urls', name: 'Extract URLs', description: 'Extract all URLs and links from any text or HTML — filter by protocol, remove UTM tracking params, group by domain with favicons. Export CSV/JSON. Free, private.', icon: '🔗', keywords: 'extract urls from text online free, link extractor from html free, pull all links from webpage text, url scraper from document no signup, extract hyperlinks from text csv download, remove utm tracking from urls online free' },
      { slug: 'extract-numbers', name: 'Extract Numbers', description: 'Extract all numbers from text', icon: '🔢', keywords: 'extract only numbers from text online' },
      { slug: 'extract-phones', name: 'Extract Phone Numbers', description: 'Extract phone numbers from any text or document — auto-detects country codes for 28+ countries with flags, E.164 normalization, digits-only mode. Export CSV/JSON. Free, private.', icon: '📱', keywords: 'extract phone numbers from text online free, phone number extractor from document pdf free, pull phone numbers from text no signup, bulk phone extractor paste text csv download, international phone number extractor with country code, extract mobile numbers from text free browser tool' },
      { slug: 'pii-redactor', name: 'PII & Privacy Redactor', description: 'Redact sensitive data (emails, IPs, API keys, CCs, phones) from text instantly. 100% client-side privacy, visual toggle dashboard, and multi-format replacement.', icon: '🛡️', keywords: 'pii redactor online free, redact sensitive data online, remove emails ip credit cards from text, data anonymizer tool, privacy text redactor secure' },
      { slug: 'find-replace', name: 'Find and Replace', description: 'Find and replace text in bulk', icon: '🔎', keywords: 'find and replace text online bulk' },
      { slug: 'regex-tester', name: 'Regex Tester', description: 'Test regular expressions with real-time match highlighting, group capture details, and execution speed. Includes 15+ common patterns and replace mode.', icon: '🧪', keywords: 'regex tester online live highlighting, regular expression tester and debugger, regex replace mode test, regex pattern cheatsheet online' },
      { slug: 'text-compare', name: 'Text Compare / Diff', description: 'Compare two texts side by side', icon: '⚖️', keywords: 'compare two texts side by side online' },
    ],
  },
  {
    id: 'generators-randomizers',
    name: 'Generators & Randomizers',
    description: 'Generate passwords, UUIDs, random strings, mock data, and lorem ipsum text instantly.',
    icon: '🎲',
    color: '#f59e0b',
    tools: [
      { slug: 'uuid-generator', name: 'UUID Generator', description: 'Generate UUID v4, v7, and v1 in bulk — up to 50,000. Decode & validate existing UUIDs. Uppercase, no-hyphens, braces, URN formats. Export TXT/CSV/JSON. Free, browser-based.', icon: '🆔', keywords: 'uuid generator online free bulk v4 v7, generate uuid v7 time-ordered database, random uuid generator bulk download csv, guid generator online braces format, uuid validator decoder online free, uuid v4 vs v7 generator' },
      { slug: 'password-generator', name: 'Password Generator', description: 'Generate strong random passwords and memorable passphrases. Entropy meter, crack time estimation, adjustable length (4-128), character toggles, and bulk generation. 100% client-side.', icon: '🔑', keywords: 'strong password generator online free, random password generator secure, passphrase generator diceware, password entropy calculator, bulk password generator download, generate strong password with symbols' },
      { slug: 'lorem-ipsum', name: 'Lorem Ipsum Generator', description: 'Generate placeholder text in 4 styles: Classic Latin, Hipster, Corporate, and Pirate. Paragraphs, sentences, words, or bullet lists with HTML wrap option. Free, instant.', icon: '📝', keywords: 'lorem ipsum generator online free, placeholder text generator paragraphs, dummy text generator html, hipster ipsum generator, corporate buzzword lorem ipsum' },
      { slug: 'random-number', name: 'Random Number Generator', description: 'Generate random numbers within a range', icon: '🔢', keywords: 'random number generator min max range' },
      { slug: 'random-string', name: 'Random String Generator', description: 'Generate random alphanumeric strings', icon: '🔠', keywords: 'random string generator custom length' },
      { slug: 'string-repeater', name: 'String Repeater', description: 'Repeat a text string multiple times', icon: '🔁', keywords: 'repeat text string multiple times online' },
      { slug: 'fake-name-generator', name: 'Fake Name Generator', description: 'Generate random fake names', icon: '👤', keywords: 'random fake name generator online' },
      { slug: 'fake-address-generator', name: 'Fake Address Generator', description: 'Generate random fake addresses', icon: '🏠', keywords: 'random fake physical address generator' },
      { slug: 'mac-address-generator', name: 'MAC Address Generator', description: 'Generate random MAC addresses', icon: '🌐', keywords: 'random mac address generator online' },
      { slug: 'string-combiner', name: 'String Combiner', description: 'Combine prefixes and suffixes with lists', icon: '➕', keywords: 'combine text string lists online' },
      { slug: 'password-strength', name: 'Password Strength Analyzer', description: 'Analyze password strength with entropy calculation, crack time estimation, 10-point security checklist, and actionable recommendations. 100% offline and private.', icon: '🛡️', keywords: 'password strength checker online free, how strong is my password, password entropy calculator, password security analyzer, check password strength meter, is my password safe checker' },
      { slug: 'zalgo-text', name: 'Zalgo / Glitch Text Generator', description: 'Generate corrupted, glitchy Zalgo text', icon: '👁️', keywords: 'zalgo text generator glitch text creepy text copy paste' },
    ],
  },
  {
    id: 'text-hasher-cryptography',
    name: 'Text Hasher & Cryptography',
    description: 'Hash strings using MD5, SHA-256 or encrypt/decrypt text securely using AES/DES directly in the browser.',
    icon: '🔐',
    color: '#ef4444',
    tools: [
      { slug: 'md5-hash', name: 'MD5 Hash', description: 'Generate MD5 hash of text', icon: '#️⃣', keywords: 'md5 hash generator online free' },
      { slug: 'sha1-hash', name: 'SHA-1 Hash', description: 'Generate SHA-1 hash of text', icon: '#️⃣', keywords: 'sha1 hash generator online' },
      { slug: 'sha256-hash', name: 'SHA-256 Hash', description: 'Generate SHA-256 hash of text', icon: '#️⃣', keywords: 'sha256 hash generator secure online' },
      { slug: 'sha512-hash', name: 'SHA-512 Hash', description: 'Generate SHA-512 hash of text', icon: '#️⃣', keywords: 'sha512 hash generator online' },
      { slug: 'sha224-hash', name: 'SHA-224 Hash', description: 'Generate SHA-224 hash of text', icon: '#️⃣', keywords: 'sha224 hash generator online' },
      { slug: 'sha384-hash', name: 'SHA-384 Hash', description: 'Generate SHA-384 hash of text', icon: '#️⃣', keywords: 'sha384 hash generator online' },
      { slug: 'sha3-hash', name: 'SHA-3 Hash', description: 'Generate SHA-3 hash of text', icon: '#️⃣', keywords: 'sha3 hash generator online' },
      { slug: 'ripemd160-hash', name: 'RIPEMD-160 Hash', description: 'Generate RIPEMD-160 hash of text', icon: '#️⃣', keywords: 'ripemd160 hash generator online' },
      { slug: 'aes-encrypt-decrypt', name: 'AES Encrypt / Decrypt', description: 'Encrypt and decrypt text using AES', icon: '🔒', keywords: 'aes text encrypt decrypt online' },
      { slug: 'des-encrypt-decrypt', name: 'DES Encrypt / Decrypt', description: 'Encrypt and decrypt text using DES', icon: '🔐', keywords: 'des text encrypt decrypt online' },
      { slug: 'bcrypt-generator', name: 'Bcrypt Generator & Checker', description: 'Generate and verify Bcrypt hashes securely in your browser — single or batch mode. Adjustable salt rounds with security meter, CSV export for batch results. 100% client-side.', icon: '🛡️', keywords: 'bcrypt generator online free, bcrypt hash checker verifier online, bcrypt password hash generator, batch bcrypt hash generator csv, bcrypt salt rounds calculator, verify bcrypt hash online free secure' },
    ],
  },
  {
    id: 'list-array-tools',
    name: 'List & Array Tools',
    description: 'Shuffle, combine, sort, or manipulate text lists and arrays effortlessly.',
    icon: '📋',
    color: '#10b981',
    tools: [
      { slug: 'shuffle-list', name: 'Shuffle List', description: 'Randomize the order of items in a list', icon: '🔀', keywords: 'shuffle list items random order online' },
      { slug: 'list-intersection', name: 'List Intersection', description: 'Find common items between two lists', icon: '🤝', keywords: 'find common items list intersection online' },
      { slug: 'list-difference', name: 'List Difference', description: 'Find unique items between two lists', icon: '≠', keywords: 'find unique items list difference online' },
      { slug: 'comma-separator', name: 'Comma Separator', description: 'Convert list to comma-separated text', icon: '💬', keywords: 'convert list to comma separated string' },
      { slug: 'split-text', name: 'Split Text', description: 'Split text into a list by delimiter', icon: '✂️', keywords: 'split text string by delimiter online' },
      { slug: 'join-text', name: 'Join Text', description: 'Join list items with a delimiter', icon: '🔗', keywords: 'join list items string array online' },
      { slug: 'number-to-words', name: 'Number to Words', description: 'Convert digits to written words', icon: '🔠', keywords: 'convert numbers to words written out' },
      { slug: 'words-to-numbers', name: 'Words to Numbers', description: 'Convert written words to digits', icon: '🔢', keywords: 'convert words to numbers digits' },
      { slug: 'add-prefix', name: 'Add Prefix to List', description: 'Add prefix string to all list items', icon: '➡️', keywords: 'add prefix to all lines in list' },
      { slug: 'add-suffix', name: 'Add Suffix to List', description: 'Add suffix string to all list items', icon: '⬅️', keywords: 'add suffix to all lines in list' },
    ],
  },
  {
    id: 'web-developer-tools',
    name: 'Web & Developer Tools',
    description: 'Tools for developers: decode JWTs, parse URLs, extract CSS colors, and format tags.',
    icon: '💻',
    color: '#0ea5e9',
    tools: [
      { slug: 'jwt-decoder', name: 'JWT Decoder', description: 'Decode JSON Web Tokens instantly — color-coded header/payload/signature, live expiry countdown, claim-by-claim breakdown, algorithm detection. 100% client-side, never leaves your browser.', icon: '🔑', keywords: 'jwt decoder online free, decode json web token online, jwt debugger token inspector, jwt expiry checker online, jwt token viewer claims decoder, jwt.io alternative free private' },
      { slug: 'color-converter', name: 'Color Converter', description: 'Convert between HEX, RGB, HSL, HSV, CMYK with live preview. WCAG accessibility checker, color harmonies, shades & tints palette. Copy as CSS variable or Tailwind class.', icon: '🎨', keywords: 'hex to rgb converter online free, color converter hex rgb hsl cmyk, wcag contrast checker color, color palette generator harmonies, hsl to hex converter online, color picker converter tool free' },
      { slug: 'css-color-extractor', name: 'CSS Color Extractor', description: 'Extract color codes from CSS', icon: '🖌️', keywords: 'extract hex rgb colors from css code' },
      { slug: 'query-string-parser', name: 'Query String Parser', description: 'Parse URL query string parameters', icon: '🔗', keywords: 'parse url query string parameters to json' },
      { slug: 'url-slug-generator', name: 'URL Slug Generator', description: 'Convert text to a URL-friendly slug', icon: '🔗', keywords: 'create seo url slug generator online' },
      { slug: 'html-tag-remover', name: 'HTML Tag Remover', description: 'Strip specific HTML tags from text', icon: '🧹', keywords: 'remove specific html tags strip code' },
      { slug: 'bbcode-to-html', name: 'BBCode to HTML', description: 'Convert forum BBCode to HTML', icon: '🔁', keywords: 'convert bbcode to html tag parser' },
      { slug: 'html-to-bbcode', name: 'HTML to BBCode', description: 'Convert HTML to forum BBCode', icon: '🔄', keywords: 'convert html to bbcode forum tag parser' },
      { slug: 'markdown-stripper', name: 'Markdown Stripper', description: 'Remove markdown formatting from text', icon: '📝', keywords: 'remove strip markdown formatting text' },
      { slug: 'sql-escaper', name: 'SQL Escaper', description: 'Escape quotes in SQL strings', icon: '🛡️', keywords: 'escape sql quotes string injector' },
    ],
  },
  {
    id: 'ai-data-tools',
    name: 'AI & Data Cleaners',
    description: 'Clean transcripts, sanitize AI prompts, and extract emails securely. 100% private, no server uploads.',
    icon: '🤖',
    color: '#8b5cf6',
    tools: [
      { slug: 'transcript-cleaner', name: 'Zoom/Teams Transcript Cleaner', description: 'Remove timestamps and names from meeting transcripts', icon: '🎙️', keywords: 'remove timestamps from zoom transcript clean teams transcript formatting text' },
      { slug: 'ai-prompt-sanitizer', name: 'AI Prompt Sanitizer', description: 'Clean text and remove markdown for ChatGPT to save tokens', icon: '🧹', keywords: 'clean text for chatgpt remove markdown save tokens format prompt' },
      { slug: 'secure-email-extractor', name: 'Secure Email Extractor', description: 'Extract emails locally from any text without server tracking', icon: '📧', keywords: 'extract emails from text online safe privacy no tracking client side' }
    ],
  },
  {
    id: 'pdf-text-tools',
    name: 'PDF Text Extract & Clean',
    description: 'Extract raw text from PDFs instantly in your browser. Remove line breaks, fix hyphens, and clean up PDF formatting for easy copying to ChatGPT or Word.',
    icon: '📄',
    color: '#ef4444',
    tools: [
      { slug: 'pdf-to-text', name: 'PDF to Raw Text', description: 'Extract raw text from any PDF file', icon: '📝', keywords: 'extract text from pdf online free browser pdf.js' },
      { slug: 'pdf-line-break-remover', name: 'PDF Line Break Remover', description: 'Extract PDF text and remove broken line breaks automatically', icon: '🔧', keywords: 'remove line breaks from pdf copy paste clean text chatgpt' },
      { slug: 'pdf-text-editor', name: 'PDF Editor', description: 'Edit text, annotate, sign and redact PDF files free online — no upload, 100% private', icon: '✏️', keywords: 'edit pdf online free no upload, pdf editor browser free, free online pdf editor no watermark, edit text in pdf free, pdf editor online free no watermark no signup, edit pdf without adobe acrobat, how to edit text in pdf file online for free, best free pdf editor 2026, sign pdf online free, merge pdf free, compress pdf free, edit scanned pdf free ocr, pdf form filler free, redact pdf free, edit pdf on phone free, smallpdf alternative free, sejda alternative free no limit, ilovepdf alternative, pdf editor with find and replace, edit pdf resume invoice free, browser based pdf editor free, pdf editor unlimited pages free, pdf editor safe secure private, free pdf annotator online, edit pdf without uploading to server, password protect pdf free, add watermark to pdf free, pdf editor chromebook iphone ipad free' },
      { slug: 'merge-pdf', name: 'Merge PDF', description: 'Combine multiple PDF files in your chosen order — free, private, no upload or watermark', icon: '🔗', keywords: 'merge pdf online free, combine pdf files free, join pdfs online no upload, merge pdf no watermark free' },
      { slug: 'annotate-pdf', name: 'Annotate PDF', description: 'Highlight, underline and add sticky notes to PDFs online free', icon: '🖊️', keywords: 'annotate pdf online free, highlight pdf online, add comments to pdf free, pdf annotation tool browser' },
      { slug: 'sign-pdf', name: 'Sign PDF', description: 'Add your signature to any PDF online free — draw, type or upload', icon: '✍️', keywords: 'sign pdf online free, esign pdf free no signup, add signature to pdf free, electronic signature pdf browser' },
      { slug: 'redact-pdf', name: 'Redact PDF', description: 'Permanently black out sensitive text in PDFs — free, 100% private', icon: '⬛', keywords: 'redact pdf online free, black out text in pdf, pdf redaction tool free, remove sensitive info from pdf' },
      { slug: 'watermark-pdf', name: 'Watermark PDF', description: 'Add a watermark to all pages of your PDF — free, no signup', icon: '🔖', keywords: 'add watermark to pdf free online, pdf watermark tool browser, stamp pdf confidential free, watermark all pages pdf' },
      { slug: 'compress-pdf', name: 'Compress PDF', description: 'Reduce PDF file size online free — adjust quality, no upload required', icon: '📦', keywords: 'compress pdf online free, reduce pdf file size free, shrink pdf no upload, pdf compressor browser' },
      { slug: 'protect-pdf', name: 'Password Protect PDF', description: 'Add a password to your PDF free — browser-based, no upload', icon: '🔐', keywords: 'password protect pdf free online, encrypt pdf online free, add password to pdf browser, lock pdf free' },
      { slug: 'split-pdf', name: 'Split PDF', description: 'Split a PDF into multiple files online free — extract pages or split by page range. No upload, no signup.', icon: '✂️', keywords: 'split pdf online free, split pdf into pages free, extract pages from pdf online, divide pdf file free no signup, separate pdf pages online free' },
      { slug: 'pdf-page-numbers', name: 'Add Page Numbers to PDF', description: 'Add page numbers to PDF online free — choose position, font size and starting number. No upload, 100% private.', icon: '🔢', keywords: 'add page numbers to pdf free online, insert page numbers in pdf browser, number pdf pages free no signup, pdf page numbering tool free' },
      { slug: 'flipbook-maker', name: 'PDF Flipbook Maker', description: 'Turn a PDF into an interactive flipbook with templates and portable HTML export — free and private', icon: '📖', keywords: 'free flipbook maker, pdf to flipbook online, interactive pdf viewer, digital catalog maker, html flipbook creator' },
      { slug: 'pdf-to-word', name: 'PDF to Word Converter', description: 'Convert PDF to editable Word document (.docx) or plain text free — no server upload, preserves text layout, no page limit.', icon: '📝', keywords: 'pdf to word converter free online, convert pdf to docx free no signup, pdf to word free no watermark, extract text from pdf to word, pdf to editable document free browser' },
    ],
  },
  {
    id: 'premium-pdf-tools',
    name: 'Premium PDF Tools',
    description: 'Advanced PDF processing — batch operations, table extraction, OCR, redaction, watermark removal, AI summarizer, and compression. Freemium: basic uses free, unlimited with Pro.',
    icon: '⚡',
    color: '#7c3aed',
    tools: [
      { slug: 'batch-pdf-processor', name: 'Batch PDF Processor', description: 'Upload up to 50 PDFs at once — extract text, merge, convert to JPG, or compress in one click. Download results as ZIP.', icon: '📑', pro: true, keywords: 'batch pdf processor online free, bulk pdf converter, process multiple pdfs at once, batch pdf to text extractor, mass pdf merge tool free' },
      { slug: 'pdf-to-excel', name: 'PDF to Excel', description: 'Convert PDF tables to Excel (.xlsx) with smart column detection — bank statements, invoices, reports. Auto-detects rows and columns.', icon: '📊', pro: true, keywords: 'pdf to excel converter free online, convert pdf table to excel, pdf to xlsx free, extract table from pdf to spreadsheet, bank statement pdf to excel free' },
      { slug: 'ocr-unlimited', name: 'OCR for Scanned PDFs', description: 'Extract text from scanned PDFs using high-resolution OCR — 12 languages including Hindi, Arabic, Chinese. Export as text or Word doc.', icon: '🔍', pro: true, keywords: 'ocr pdf free online, scanned pdf to text converter free, pdf ocr online free no limit, extract text from scanned document free, hindi ocr pdf online free' },
      { slug: 'pdf-redactor', name: 'PDF Redaction Tool', description: 'Permanently black out sensitive information in PDFs — auto-detects emails, phone numbers, Aadhaar, PAN, credit cards. Draw or auto-redact.', icon: '🔒', pro: true, keywords: 'redact pdf online free, black out text in pdf free, pdf redaction tool aadhaar pan, remove sensitive info from pdf, pdf pii remover free' },
      { slug: 'pdf-watermark-remover', name: 'PDF Watermark Remover', description: 'Detect and remove text watermarks from PDFs — DRAFT, CONFIDENTIAL, SAMPLE and custom text. Before/after preview.', icon: '💧', pro: true, keywords: 'remove watermark from pdf free online, pdf watermark remover free, delete watermark pdf online, remove draft watermark from pdf, remove confidential stamp pdf' },
      { slug: 'pdf-summarizer', name: 'AI PDF Summarizer', description: 'Get a concise summary of any long PDF — research papers, reports, legal documents. Adjustable length, key findings, bullet points. 100% offline.', icon: '🤖', pro: true, keywords: 'summarize pdf online free, pdf summarizer ai free, ai summary of pdf document, pdf to summary converter, summarize research paper pdf free' },
      { slug: 'pdf-compressor', name: 'PDF Compressor', description: 'Reduce PDF file size with 3 quality levels — batch compress multiple files. Before/after size comparison. No upload to servers.', icon: '📦', pro: true, keywords: 'compress pdf online free, reduce pdf file size free, shrink pdf without quality loss, batch pdf compressor free, pdf file size reducer online' },
    ],
  },
  {
    id: 'audio-speech-tools',
    name: 'Audio & Speech Tools',
    description: 'Convert text to speech, listen to articles, and configure multiple voices, pitches, and speeds entirely in your browser.',
    icon: '🔊',
    color: '#eab308',
    tools: [
      { slug: 'text-to-audio', name: 'Text to Audio (TTS)', description: 'Convert text to spoken audio with 50+ languages', icon: '🗣️', keywords: 'text to audio converter text to speech tts online free multiple languages voices' },
    ],
  },
  {
    id: 'social-media-tools',
    name: 'Social Media Creator Tools',
    description: 'Format, optimize, and organize your text for Instagram, TikTok, Twitter, YouTube, and LinkedIn.',
    icon: '📱',
    color: '#d946ef',
    tools: [
      { slug: 'instagram-caption-spacer', name: 'Instagram & TikTok Caption Spacer', description: 'Fix line breaks and add invisible spaces for Instagram and TikTok captions', icon: '📝', keywords: 'instagram caption spacer tool free invisible space for instagram tiktok line break fixer copy paste caption formatter' },
      { slug: 'twitter-thread-splitter', name: 'Twitter/X Thread Splitter', description: 'Split long text into perfectly sized tweet threads with auto-numbering', icon: '🧵', keywords: 'twitter thread maker online free split text into tweets tweet thread generator x thread splitter tool' },
      { slug: 'youtube-timestamp-generator', name: 'YouTube Timestamp & Chapter Generator', description: 'Format timestamps into YouTube chapter markers for video descriptions', icon: '⏱️', keywords: 'youtube chapter generator free youtube timestamp formatter video description timestamp maker online' },
      { slug: 'social-media-character-counter', name: 'Social Media Character Limit Checker', description: 'Check text length against Instagram, Twitter, TikTok, LinkedIn, and YouTube limits', icon: '📊', keywords: 'social media character counter instagram caption limit checker twitter character limit tiktok caption length linkedin post limit' },
      { slug: 'fancy-font-generator', name: 'Fancy Font & Aesthetic Text Generator', description: 'Generate stylish Unicode fonts for Instagram bios, TikTok names, and social media profiles', icon: '✨', keywords: 'instagram bio font generator aesthetic text generator fancy font copy paste unicode text converter cool fonts for social media' },
      { slug: 'hashtag-shuffler', name: 'Instagram Hashtag Shuffler & Mixer', description: 'Randomly shuffle and pick hashtags to avoid Instagram shadowban', icon: '🔀', keywords: 'hashtag shuffler online free randomize instagram hashtags hashtag mixer avoid shadowban instagram tag randomizer' },
      { slug: 'youtube-title-analyzer', name: 'YouTube Title & Description SEO Analyzer', description: 'Analyze and optimize YouTube video titles and descriptions for higher CTR and SEO', icon: '🎬', keywords: 'youtube title analyzer free youtube seo checker video title optimizer youtube description analyzer ctr optimizer' },
      { slug: 'emoji-translator', name: 'Emoji Translator & Text Enhancer', description: 'Auto-add relevant emojis to your text for engaging social media posts', icon: '😀', keywords: 'text to emoji converter online emoji translator add emojis to text automatically emoji text enhancer for social media' },
      { slug: 'teleprompter-formatter', name: 'Teleprompter Script Formatter', description: 'Format scripts for easy teleprompter reading on mobile while recording Reels and TikToks', icon: '📜', keywords: 'teleprompter text formatter free script reader format online mobile teleprompter for tiktok reels video script formatter' },
      { slug: 'utm-link-builder', name: 'UTM Link Builder for Creators', description: 'Build UTM tracking links for Instagram bio, YouTube descriptions, and social media campaigns', icon: '🔗', keywords: 'utm link builder free simple utm generator social media tracking link creator instagram bio link tracker youtube link builder' },
    ],
  },
  {
    id: 'spreadsheet-tools',
    name: 'Excel & Spreadsheet Tools',
    description: 'Upload, view, edit, clean, sort, filter, and export Excel files online. No signup, fully private — all processing in your browser.',
    icon: '📊',
    color: '#16a34a',
    tools: [
      { slug: 'excel-editor', name: 'Excel Editor & Viewer', description: 'Upload, edit, clean, sort, filter and export Excel & CSV files online', icon: '📊', keywords: 'excel editor online free upload xlsx csv edit spreadsheet viewer no signup' },
      { slug: 'excel-to-csv', name: 'Excel to CSV Converter', description: 'Convert Excel XLSX files to CSV online free — instant, no upload to servers, no signup required.', icon: '📋', keywords: 'excel to csv converter free online, xlsx to csv online free, convert excel to csv no upload, xlsx to csv free no signup, export excel as csv browser' },
      { slug: 'csv-to-excel', name: 'CSV to Excel Converter', description: 'Convert CSV files to Excel XLSX online free — instant download, no upload, no signup.', icon: '📊', keywords: 'csv to excel converter free online, convert csv to xlsx free, csv to excel no upload, csv to spreadsheet online free' },
    ],
  },
  {
    id: 'gta-6-tools',
    name: 'GTA 6 Tools',
    description: 'Trending GTA 6 tools: generate Vice City news headlines, custom license plates, check PC specs, explore the map, and create rap sheets. Build hype for Grand Theft Auto VI!',
    icon: '🌴',
    color: '#f472b6',
    tools: [
      { slug: 'vice-city-headline-generator', name: 'Vice City News Headline Generator', description: 'Create a custom Florida Man / Vice City style breaking news graphic.', icon: '📰', keywords: 'gta 6 news generator vice city headline maker florida man meme generator grand theft auto 6 custom news breaking news generator gta vi meme tool' },
      { slug: 'vice-city-license-plate', name: 'Vice City License Plate Creator', description: 'Design a custom Leonida state license plate in GTA 6 style.', icon: '🚗', keywords: 'gta 6 license plate generator custom vice city plate maker leonida state plate creator grand theft auto 6 car plate design' },
      { slug: 'gta-6-pc-requirements', name: 'GTA 6 PC Requirements Checker', description: 'Check if your PC can run GTA 6 and get upgrade recommendations.', icon: '💻', keywords: 'can my pc run gta 6 system requirements checker gta vi specs test pc builder gta 6 minimum requirements recommended specs' },
      { slug: 'vice-city-speculation-map', name: 'Vice City Interactive Map', description: 'Explore and pin locations on the speculated GTA 6 Vice City map.', icon: '🗺️', keywords: 'gta 6 map interactive vice city map explorer leonida map gta vi locations points of interest speculation map' },
      { slug: 'vice-city-rap-sheet', name: 'Vice City Rap Sheet Generator', description: 'Generate your own VCPD criminal record and mugshot card.', icon: '🔫', keywords: 'gta 6 mugshot generator vice city police record maker criminal rap sheet creator vcpd wanted poster generator gta vi character card' },
    ],
  },
  {
    id: 'file-editor-tools',
    name: 'File & Document Editor',
    description: 'Edit text in PDF, images, Word docs, and any file online — free, no watermark, no signup. OCR-powered, 100% private, all processing in your browser.',
    icon: '📄',
    color: '#0ea5e9',
    tools: [

      {
        slug: 'image-text-editor',
        name: 'Image Text Editor',
        description: 'Edit text in JPG, PNG, WEBP and any image online free — OCR-powered, instant, 100% private',
        icon: '🖼️',
        keywords: 'edit text in image online free, change text in jpg png online, ocr image text editor free, extract text from image and edit, remove text from image online'
      },
      {
        slug: 'word-document-editor',
        name: 'Word Document Editor',
        description: 'Edit DOCX Word documents online free without Microsoft Word — instant, private, no signup',
        icon: '📝',
        keywords: 'edit word document online free without microsoft, docx editor browser free, open docx file online edit, word document editor no signup'
      },
      {
        slug: 'text-file-editor',
        name: 'Text File Editor',
        description: 'Edit TXT, CSV, MD, HTML, XML, JSON and any text file online — full-screen, free, instant',
        icon: '📃',
        keywords: 'edit text file online free, txt csv editor browser, online notepad open any file, edit txt file online, free text file editor no download'
      },
      {
        slug: 'universal-file-editor',
        name: 'Universal File Editor',
        description: 'Upload any file and edit all text — PDF, image, Word, CSV, JSON — free, no watermark, no signup',
        icon: '🗂️',
        keywords: 'edit any file text online free, universal document editor browser, all file types text editor online, upload file edit text free'
      },
    ],
  },
  {
    id: 'productivity-tools',
    name: 'Productivity & Writing Tools',
    description: 'Boost your productivity with typing speed test, online notepad, speech to text, AI text humanizer, and text to handwriting converter. All free, no signup.',
    icon: '⚡',
    color: '#8b5cf6',
    tools: [
      {
        slug: 'typing-speed-test',
        name: 'Typing Speed Test',
        description: 'Free online typing speed test — check your WPM, accuracy, and errors in 1, 2 or 5 minutes. Works in 6 languages.',
        icon: '⌨️',
        keywords: 'typing speed test online free wpm, typing test check my speed, how fast can i type test, words per minute test online, free typing test 1 minute no signup',
      },
      {
        slug: 'online-notepad',
        name: 'Online Notepad',
        description: 'Free online notepad with auto-save, multiple tabs, dark mode, word count, Markdown preview and export to TXT/HTML.',
        icon: '📒',
        keywords: 'online notepad free no signup, free notepad online auto save, online text editor notepad browser, open notepad online free, best free online notepad',
      },
      {
        slug: 'speech-to-text',
        name: 'Speech to Text',
        description: 'Free online speech to text converter — speak into your microphone and get instant text transcription. Works in 6 languages.',
        icon: '🎤',
        keywords: 'speech to text online free no signup, voice to text converter free online, speak and type online free, free dictation software online, microphone to text online',
      },
      {
        slug: 'ai-text-humanizer',
        name: 'AI Text Humanizer',
        description: 'Free AI to human text converter — make AI-generated text sound natural and human. No signup, 100% private.',
        icon: '🤖',
        keywords: 'ai text humanizer free online, convert ai text to human text free, make chatgpt text sound human, ai to human text converter no signup, humanize ai written text free',
      },
      {
        slug: 'text-to-handwriting',
        name: 'Text to Handwriting',
        description: 'Convert typed text to realistic handwriting style online free — choose paper style, pen color, download as PNG.',
        icon: '✍️',
        keywords: 'text to handwriting converter free online, convert text to handwriting online, make text look handwritten free, typing to handwriting generator, handwriting text converter download png',
      },
      {
        slug: 'resume-builder',
        name: 'Free Resume Builder',
        description: 'Build a professional resume online free — 5 templates, live preview, PDF download with no watermark. No signup required.',
        icon: '📄',
        keywords: 'free resume builder online no watermark, resume maker free PDF download, professional resume builder no signup, CV maker free online India, create resume online free download PDF',
      },
      {
        slug: 'job-application-pack',
        name: 'Job Application Auto-Pack',
        description: 'Paste your resume + job description → auto-generates tailored resume, cover letter, HR email, LinkedIn message & follow-up email. Download all 5 as .docx files in one ZIP. ATS keyword scoring. 100% private, free.',
        icon: '🚀',
        keywords: 'job application pack generator free, tailored resume cover letter generator, ats resume keyword optimizer free, job application email generator, linkedin message recruiter template free, cover letter generator from job description, resume keyword matcher free online, job application automation tool, how to tailor resume to job description free, ats friendly resume generator no signup',
      },
    ],
  }
  ,
  // ═══════════════════════════════════════════════════════
  // IMAGE TOOLS — 500K+ monthly searches, all browser-based
  // ═══════════════════════════════════════════════════════
  {
    id: 'ai-document-tools',
    name: 'AI Document Tools',
    description: 'AI-powered document processing tools — compare PDFs, extract tables from screenshots, analyze bank statements, generate MCQs, and convert lecture PDFs to study notes. 100% private, browser-based.',
    icon: '🤖',
    color: '#7c3aed',
    tools: [
      {
        slug: 'pdf-diff-checker',
        name: 'PDF Difference Checker',
        description: 'Compare two PDF files and find every difference — word-level text diff with red/green highlights. Free, no upload, no signup.',
        icon: '🔍',
        keywords: 'compare two pdf files online free, pdf difference checker, pdf diff tool free no upload, find differences between pdfs, pdf comparison tool free, compare pdf documents online',
      },
      {
        slug: 'screenshot-to-excel',
        name: 'Screenshot to Excel',
        description: 'Convert screenshots and images of tables to Excel/CSV using OCR. Extract table data from photos instantly. No upload, free.',
        icon: '📸',
        keywords: 'screenshot to excel free online, image to excel converter free, photo to spreadsheet ocr, table from screenshot to csv free, convert image table to excel no upload',
      },
      {
        slug: 'bank-statement-analyzer',
        name: 'Bank Statement Analyzer',
        description: 'Analyze bank statements — categorize transactions, spending insights, charts, export to CSV/Excel. Upload PDF or CSV. 100% private.',
        icon: '🏦',
        keywords: 'bank statement analyzer free online, analyze bank statement pdf free, categorize bank transactions online, spending analysis bank statement free, bank statement reader free no signup',
      },
      {
        slug: 'scanned-pdf-to-data',
        name: 'Scanned PDF to Structured Data',
        description: 'Extract structured data from scanned PDFs using OCR — tables, text, key-value pairs. Export to JSON, CSV or Excel. Free, private.',
        icon: '📊',
        keywords: 'scanned pdf to excel free, extract table from scanned pdf online free, pdf ocr table extractor, scanned document to structured data, pdf to json extractor free no upload',
      },
      {
        slug: 'screenshot-to-document',
        name: 'Screenshot to Editable Document',
        description: 'Convert screenshots and images to editable Word, PDF or text documents using OCR. Free, no upload to servers.',
        icon: '📄',
        keywords: 'screenshot to word document free, image to editable document free, ocr screenshot to text free, convert screenshot to docx free, photo to editable document no upload',
      },
      {
        slug: 'pdf-to-mcq',
        name: 'PDF to MCQ Generator',
        description: 'Generate multiple choice questions from any PDF, notes or text. AI creates MCQs with 4 options and answer key. Free, no signup.',
        icon: '❓',
        keywords: 'pdf to mcq generator free, multiple choice question generator from pdf, mcq maker from document free, quiz generator from pdf free no signup, ai mcq generator from text free',
      },
      {
        slug: 'lecture-to-notes',
        name: 'Lecture PDF to Study Notes',
        description: 'Convert lecture PDFs and slides to organized study notes — bullet points, Cornell notes, mind map outline. Free, instant.',
        icon: '📝',
        keywords: 'lecture pdf to notes free, pdf to study notes converter, convert lecture slides to notes free, ai notes from pdf free no signup, summarize lecture pdf free',
      },
      {
        slug: 'document-to-excel',
        name: 'Document to Excel Extractor',
        description: 'Extract all tables and structured data from any document — PDF, Word, image — into Excel or CSV. Free, browser-based, no signup.',
        icon: '📋',
        keywords: 'extract table from pdf to excel free, document to excel extractor, pdf table to csv free online, extract data from document to spreadsheet free no upload',
      },
    ],
  },
  {
    id: 'image-tools',
    name: 'Image Tools',
    description: 'Compress, resize, convert and edit images online free. JPG, PNG, WebP, GIF — all processed in your browser, no upload to servers.',
    icon: '🖼️',
    color: '#0ea5e9',
    tools: [
      {
        slug: 'compress-image',
        name: 'Image Compressor',
        description: 'Compress JPG, PNG and WebP images online free — reduce file size without losing quality. No upload, no signup.',
        icon: '📦',
        keywords: 'compress image online free, reduce image file size free, jpg compressor online no upload, png compressor free, image size reducer online, compress photo free',
      },
      {
        slug: 'resize-image',
        name: 'Image Resizer',
        description: 'Resize images online free — change width, height or percentage. JPG, PNG, WebP. No upload, instant download.',
        icon: '↔️',
        keywords: 'resize image online free, change image size online, image resizer free no signup, resize jpg png online, reduce image dimensions free, photo resizer online',
      },
      {
        slug: 'convert-image',
        name: 'Image Converter',
        description: 'Convert images between JPG, PNG, WebP and GIF online free — instant, no upload, no signup required.',
        icon: '🔄',
        keywords: 'convert jpg to png free online, png to jpg converter free, webp to jpg converter free, jpg to webp converter online, image format converter free no signup',
      },
      { slug: 'png-to-jpg', name: 'PNG to JPG', description: 'Convert PNG images to JPG format online free', icon: '🖼️', keywords: 'png to jpg converter free online, convert png to jpg without losing quality' },
      { slug: 'jpg-to-png', name: 'JPG to PNG', description: 'Convert JPG images to transparent PNG online free', icon: '🖼️', keywords: 'jpg to png converter transparent background free' },
      { slug: 'webp-to-jpg', name: 'WebP to JPG', description: 'Convert WebP images to JPG format online free', icon: '🖼️', keywords: 'webp to jpg converter free, how to save webp as jpg' },
      { slug: 'webp-to-png', name: 'WebP to PNG', description: 'Convert WebP images to PNG format online free', icon: '🖼️', keywords: 'webp to png converter transparent free' },
      { slug: 'jpg-to-webp', name: 'JPG to WebP', description: 'Convert JPG images to WebP format online free', icon: '🖼️', keywords: 'jpg to webp converter reduce file size' },
      { slug: 'png-to-webp', name: 'PNG to WebP', description: 'Convert PNG images to WebP format online free', icon: '🖼️', keywords: 'png to webp converter free' },
      { slug: 'svg-to-png', name: 'SVG to PNG', description: 'Convert SVG vector graphics to PNG images online free', icon: '🖼️', keywords: 'svg to png converter high resolution free' },
      { slug: 'svg-to-jpg', name: 'SVG to JPG', description: 'Convert SVG vector graphics to JPG images online free', icon: '🖼️', keywords: 'svg to jpg converter free online' },
      { slug: 'image-to-base64', name: 'Image to Base64', description: 'Convert image files to Base64 string online free', icon: '🔤', keywords: 'image to base64 converter online free' },
      { slug: 'base64-to-image', name: 'Base64 to Image', description: 'Decode Base64 string to image file online free', icon: '🖼️', keywords: 'base64 to image decoder online free' },
      { slug: 'image-to-pdf', name: 'Image to PDF', description: 'Convert any image format to PDF online free', icon: '📄', keywords: 'image to pdf converter free online' },
      { slug: 'heic-to-png', name: 'HEIC to PNG', description: 'Convert iPhone HEIC images to PNG online free', icon: '📱', keywords: 'heic to png converter free iphone' },
      { slug: 'gif-to-png', name: 'GIF to PNG', description: 'Convert GIF animations to PNG images online free', icon: '🖼️', keywords: 'gif to png frame converter free' },
      { slug: 'bmp-to-jpg', name: 'BMP to JPG', description: 'Convert BMP bitmaps to JPG images online free', icon: '🖼️', keywords: 'bmp to jpg converter free online' },
      { slug: 'ico-to-png', name: 'ICO to PNG', description: 'Convert ICO icons to PNG images online free', icon: '🖼️', keywords: 'ico to png converter free online' },
      {
        slug: 'jpg-to-pdf',
        name: 'JPG to PDF',
        description: 'Convert JPG, PNG or any image to PDF online free — combine multiple images into one PDF. No upload, no signup.',
        icon: '📄',
        keywords: 'jpg to pdf converter free online, image to pdf converter free, convert jpg png to pdf online no signup, multiple images to pdf free, photo to pdf converter',
      },
      {
        slug: 'remove-background',
        name: 'Background Remover',
        description: 'Remove image background instantly and free — PNG with transparency or custom color. No server upload, no signup, works offline.',
        icon: '🎭',
        keywords: 'remove background from image free online, background remover no signup, transparent background png maker free, remove bg from photo free, image background eraser online no upload',
      },
      {
        slug: 'heic-to-jpg',
        name: 'HEIC to JPG Converter',
        description: 'Convert iPhone HEIC photos to JPG or PNG free online — bulk convert, no upload, instant download.',
        icon: '📱',
        keywords: 'heic to jpg converter free online, convert iphone heic to jpg, heif to jpeg online free, heic to png converter no upload, iphone photo heic converter free',
      },
      {
        slug: 'passport-photo-maker',
        name: 'Passport Photo Maker',
        description: 'Make passport photos for India, US, UK, Schengen — 35x45mm, white background, 300 DPI, print-ready 4x6 sheet. Free, no signup.',
        icon: '🪪',
        keywords: 'passport photo maker free online India, passport size photo maker 35x45mm, make passport photo online free no signup, digital passport photo creator, visa photo maker free online',
      },
      {
        slug: 'meme-generator',
        name: 'Meme Generator',
        description: 'Create memes online free — upload any image or use templates, add top/bottom text, download PNG. No watermark, no signup.',
        icon: '😂',
        keywords: 'meme generator free online no watermark, create meme with any image, meme maker online free download, add text to image meme, funny meme creator free no signup',
      },
    ],
  },
  {
    id: 'unit-converters',
    name: 'Unit Converters',
    description: 'Free offline unit conversion calculators for length, weight, temperature, area, volume, speed, and time.',
    icon: '📏',
    color: '#10b981',
    tools: [
      { slug: 'length-converter', name: 'Length Converter', description: 'Convert between meters, feet, inches, miles, and kilometers online.', icon: '📏', keywords: 'length converter, distance calculator' },
      { slug: 'weight-converter', name: 'Weight Converter', description: 'Convert between kilograms, pounds, ounces, and grams online.', icon: '⚖️', keywords: 'weight converter, mass calculator' },
      { slug: 'temperature-converter', name: 'Temperature Converter', description: 'Convert between Celsius, Fahrenheit, and Kelvin online.', icon: '🌡️', keywords: 'temperature converter, c to f' },
      { slug: 'area-converter', name: 'Area Converter', description: 'Convert between square meters, acres, hectares, and square feet online.', icon: '📐', keywords: 'area converter, square foot calculator' },
      { slug: 'volume-converter', name: 'Volume Converter', description: 'Convert between liters, gallons, cups, and fluid ounces online.', icon: '💧', keywords: 'volume converter, liquid calculator' },
      { slug: 'speed-converter', name: 'Speed Converter', description: 'Convert between mph, km/h, knots, and m/s online.', icon: '🏎️', keywords: 'speed converter, mph to kph' },
      { slug: 'time-converter', name: 'Time Converter', description: 'Convert between seconds, minutes, hours, days, and years online.', icon: '⏱️', keywords: 'time converter, minutes to hours' },
      { slug: 'data-storage-converter', name: 'Data Storage Converter', description: 'Convert between MB, GB, TB, and KB online.', icon: '💾', keywords: 'data storage converter, mb to gb' },
      { slug: 'pressure-converter', name: 'Pressure Converter', description: 'Convert between bar, psi, pascal, and atm online.', icon: '🗜️', keywords: 'pressure converter, psi to bar' },
      { slug: 'energy-converter', name: 'Energy Converter', description: 'Convert between joules, calories, and kWh online.', icon: '⚡', keywords: 'energy converter, joules to calories' },
      { slug: 'power-converter', name: 'Power Converter', description: 'Convert between watts, kilowatts, and horsepower online.', icon: '🔌', keywords: 'power converter, watts to hp' },
      { slug: 'angle-converter', name: 'Angle Converter', description: 'Convert between degrees, radians, and gradians online.', icon: '📐', keywords: 'angle converter, degrees to radians' }
    ]
  },
    {
    id: 'finance-tools',
    name: 'Finance & Document Tools',
    description: 'Free browser-based finance tools - convert bank statements to Excel, analyze spending, detect subscriptions. Works with 500+ banks worldwide. 100% private, no upload, no signup.',
    icon: '💰',
    color: '#10b981',
    tools: [
      {
        slug: 'bank-statement-converter',
        name: 'Bank Statement to Excel Converter',
        description: 'Convert any bank statement PDF to clean Excel or CSV. Auto-detects 500+ banks, categorizes spending, detects subscriptions, balance verification. Free, nothing uploaded.',
        icon: '📊',
        keywords: 'bank statement to excel converter free online, convert pdf bank statement to excel free, bank statement pdf to csv converter, bank statement analyzer free no upload, convert bank statement to spreadsheet online free',
      },
      {
        slug: 'contract-analyzer',
        name: 'AI Contract Analyzer',
        description: 'Analyze any lease, employment, or general contract instantly. Detects hidden risks, unfavorable clauses, and auto-renewals in seconds. 100% private, runs entirely in your browser.',
        icon: '⚖️',
        keywords: 'ai contract analyzer free online, analyze lease agreement online, employment contract checker, read nda online free, ai legal contract reviewer, analyze contract pdf',
      },
      {
        slug: 'bank-statement-financial-report',
        name: 'Bank Statement Financial Report',
        description: 'Upload any bank statement PDF or CSV → auto-categorizes transactions, detects subscriptions & money leaks, shows monthly income vs expense charts, financial health score, and exports a full 5-sheet Excel report. Works with 500+ banks worldwide. 100% private, no upload to servers.',
        icon: '💹',
        keywords: 'bank statement financial report generator free, bank statement analyzer pdf to excel free, personal finance report from bank statement, bank statement spending analysis free online, subscription detector bank statement, monthly expense report generator free, bank statement csv to excel with charts, personal finance tracker from bank statement, bank statement income expense analysis free, free bank statement analyzer no upload no signup',
      },
    ],
  },
  {
    id: 'government-tools',
    name: 'Government & Finance Tools',
    description: 'Free tools for Indian citizens and government employees — rupees to words, age calculator, salary slip, RTI application, GST invoice. 100% private, browser-based, no signup.',
    icon: '🏛️',
    color: '#dc2626',
    tools: [
      {
        slug: 'rupees-to-words',
        name: 'Rupees to Words Converter',
        description: 'Convert numbers to Indian Rupees in words for cheques, invoices and legal documents. Supports Lakh/Crore system with Paise. Instant copy.',
        icon: '💰',
        keywords: 'rupees to words converter free, amount in words for cheque India, number to words Indian rupees, rupees in words lakh crore paise, cheque amount words generator free',
      },
      {
        slug: 'age-calculator',
        name: 'Age Calculator',
        description: 'Calculate exact age from date of birth — years, months, days. SSC, UPSC, Railway, Bank exam eligibility checker with cut-off date support.',
        icon: '🎂',
        keywords: 'age calculator for government exam free, age calculator SSC UPSC railway bank 2026, date of birth exact age calculator India, exam eligibility age calculator years months days, age calculator with cut-off date',
      },
      {
        slug: 'salary-slip-generator',
        name: 'Salary Slip Generator',
        description: 'Generate professional salary slips with PF, ESI, HRA, DA, PT auto-calculation. Download PDF instantly. No signup, no watermark, 100% free.',
        icon: '📋',
        keywords: 'salary slip generator free India online, payslip maker free no signup no watermark, salary slip format India PDF download, free salary slip with PF ESI HRA calculation, payslip generator India 2026',
      },
      {
        slug: 'rti-application-generator',
        name: 'RTI Application Generator',
        description: 'Generate a properly formatted Right to Information (RTI) application under Section 6(1) of RTI Act 2005. Free, instant PDF, no signup.',
        icon: '📜',
        keywords: 'RTI application generator free online India, RTI format generator Section 6 RTI Act, right to information application draft free, RTI application sample format 2026, how to write RTI application India free',
      },
      {
        slug: 'gst-invoice-generator',
        name: 'GST Invoice Generator',
        description: 'Create GST-compliant tax invoices with CGST/SGST/IGST split, HSN codes, amount in words. PDF download. Free, no signup, no watermark.',
        icon: '🧾',
        keywords: 'GST invoice generator free online India, free GST bill maker no signup no watermark, tax invoice format India CGST SGST IGST, GST invoice PDF download free, GST invoice generator small business India 2026',
      },
      {
        slug: 'gov-doc-translator',
        name: 'Government Document Translator',
        description: 'Translate any government PDF or scanned image to Hindi, Marathi, Tamil, Telugu and 13 more languages. OCR for scanned documents. Plain Hindi explanation for citizens. 100% private.',
        icon: '🇮🇳',
        keywords: 'government document translator Hindi free online, translate PDF to Hindi Marathi Tamil free, OCR government document translation India, sarkari dastavez anuvad free, translate government order certificate Hindi online',
      },
      {
        slug: 'gov-doc-extractor',
        name: 'Government Document Data Extractor',
        description: 'Extract Name, DOB, Aadhaar, Address, District, Certificate No. from 100s of scanned government forms. Export to Excel, CSV, JSON. Duplicate detection. Free, 100% private.',
        icon: '📊',
        keywords: 'government document data extractor OCR free India, extract data from scanned form to Excel free, OCR PDF form data extraction India, government form digitization tool free, bulk OCR government forms Excel CSV',
      },
      {
        slug: 'rti-first-appeal',
        name: 'RTI First Appeal Generator',
        description: 'Generate a legally correct RTI First Appeal under Section 19(1) of RTI Act 2005. 4-step wizard, select appeal grounds, relief sought, download PDF. Free, no signup.',
        icon: '⚖️',
        keywords: 'RTI first appeal generator free India, Section 19(1) RTI first appeal format, RTI appeal application draft India, how to file RTI first appeal India, RTI first appeal format PDF free',
      },
      {
        slug: 'income-certificate-generator',
        name: 'Income Certificate Generator',
        description: 'Generate income certificate in standard India format — all states, SDM/Tehsildar format, amount in words auto-generated, PDF download. Free, no signup, 100% private.',
        icon: '📜',
        keywords: 'income certificate format India free online, income certificate generator all states India, SDM tehsildar income certificate PDF free, aay praman patra format India, income certificate download free',
      },
      {
        slug: 'rent-agreement-generator',
        name: 'Rent Agreement Generator',
        description: 'Generate 11-month rent agreement India with stamp duty calculator, all clauses, landlord/tenant details, witness section. PDF download. Free, no signup.',
        icon: '🏠',
        keywords: 'rent agreement format India free online, 11 month rent agreement generator India, rental agreement PDF download free India, kiraya agreement format India, stamp duty rent agreement calculator India',
      },
      {
        slug: 'pf-withdrawal-form-19',
        name: 'PF Withdrawal Form 19 Filler',
        description: 'Fill EPF Form 19 for final PF settlement — UAN, establishment, bank NEFT details, reason for leaving. Preview and download PDF. Free, 100% private.',
        icon: '🏦',
        keywords: 'PF Form 19 filler online free, EPF withdrawal form 19 PDF India, PF final settlement form 19 fill online, EPF Form 19 download fill India, how to fill PF Form 19 online free',
      },
      {
        slug: 'form-16-explainer',
        name: 'Form 16 Tax Calculator — Old vs New Regime',
        description: 'Enter Form 16 data and instantly compare tax under Old vs New regime FY 2025-26. Shows exact refund or tax due. 80C/80D/HRA auto-calculated. Free, no signup.',
        icon: '💼',
        keywords: 'Form 16 tax calculator India FY 2025-26 free, old vs new tax regime calculator Form 16, income tax calculator from Form 16, tax refund calculator India 2026, Form 16 Part B deductions calculator',
      },
    ],
  },

  // ─── VIDEO CONVERTER TOOLS ───────────────────────────────────────────────
  {
    id: 'video-converter-tools',
    name: 'Video Converter Tools',
    description: 'Convert, compress, and transform videos entirely in your browser. MP4, MOV, MKV, WebM, AVI — extract audio, create GIFs, generate subtitles, resize for social media. 100% private, no upload to servers.',
    icon: '🎬',
    color: '#7c3aed',
    tools: [
      { slug: 'video-to-mp3',      name: 'Video to MP3',               description: 'Extract MP3 audio from any video file — MP4, MOV, MKV, WebM. Fast, free, 100% private.', icon: '🎵', keywords: 'video to mp3 converter online free, extract audio from video, mp4 to mp3 free no signup' },
      { slug: 'mp4-to-mp3',        name: 'MP4 to MP3',                  description: 'Convert MP4 video to MP3 audio instantly in your browser. Choose bitrate, no file size limit.', icon: '🎵', keywords: 'mp4 to mp3 converter free online, convert mp4 to mp3 no signup' },
      { slug: 'video-to-gif',      name: 'Video to GIF',                description: 'Convert any video clip to an animated GIF. Trim start/end, set FPS and size. No upload needed.', icon: '🎞️', keywords: 'video to gif converter free online, mp4 to gif no signup browser' },
      { slug: 'mp4-converter',     name: 'Video Format Converter',      description: 'Convert between MP4, MOV, WebM, MKV, AVI and more. All conversions run in your browser.', icon: '🔄', keywords: 'video format converter online free, mp4 converter no signup, convert mov to mp4 free' },
      { slug: 'video-compressor',  name: 'Video Compressor',            description: 'Compress video files without losing quality. Reduce file size for sharing, email, or web. Free.', icon: '📦', keywords: 'video compressor online free no upload, compress mp4 online, reduce video file size free' },
      { slug: 'video-to-frames',   name: 'Video to Frames',             description: 'Extract individual frames from any video as PNG images. Set interval — every second, 1fps, 5fps.', icon: '🖼️', keywords: 'video to frames extractor online free, extract frames from video, screenshot from video' },
      { slug: 'video-transcript',  name: 'Video to Transcript',         description: 'Auto-transcribe speech in your video to plain text using AI. Supports 30+ languages. Free, private.', icon: '📝', keywords: 'video to transcript free online, transcribe video to text, video speech to text free' },
      { slug: 'video-to-srt',      name: 'Video to SRT Subtitles',      description: 'Generate timed SRT subtitle files from any video. AI transcription with precise timestamps. Free.', icon: '📋', keywords: 'video to srt free online, generate subtitles from video, srt subtitle generator free' },
      { slug: 'video-to-vtt',      name: 'Video to VTT Subtitles',      description: 'Generate WebVTT subtitle files from video. Perfect for web players and HTML5 video. Free.', icon: '💬', keywords: 'video to vtt free online, webvtt subtitle generator, html5 video subtitles free' },
      { slug: 'video-resize',      name: 'Video Resizer',               description: 'Resize video to any dimension — 1080p, 720p, 4K, or custom. Crop for social media aspect ratios.', icon: '📐', keywords: 'resize video online free, video resizer no upload, change video resolution free' },
      { slug: 'video-to-vertical', name: 'Landscape to Vertical 9:16',  description: 'Convert landscape video to vertical 9:16 for TikTok, Instagram Reels, and YouTube Shorts. Free.', icon: '📱', keywords: 'landscape to vertical video converter free, video to 9:16 tiktok reels, rotate video online free' },
      { slug: 'video-crop',        name: 'Video Cropper',               description: 'Crop video to any aspect ratio — square 1:1, portrait 4:5, landscape 16:9. Free, browser-based.', icon: '✂️', keywords: 'video cropper online free, crop video online no signup, video aspect ratio changer' },
      { slug: 'video-trim',        name: 'Video Trimmer',               description: 'Trim and cut video files to any length. Remove unwanted start/end sections. Fast, free, no upload.', icon: '🎬', keywords: 'video trimmer online free no signup, cut video online, trim mp4 free browser' },
    ],
  },
];

// Helper to read content safely
function getLocaleContent(lang) {
  const content = localeContents[lang];
  return content || localeContents['en'];
}

// ═══════════════════════════════════════════════════════
// LOCALE READINESS — decides which localized URLs are real,
// self-canonical search landing pages. A localized page that is
// just the English copy under /xx/ must NOT be indexed: it competes
// with the English URL and wastes crawl budget ("Discovered – not
// indexed", "Duplicate, Google chose different canonical").
// ═══════════════════════════════════════════════════════
const _readinessCache = {};

function differs(localized, english) {
  return typeof localized === 'string' && localized.trim().length > 0 && localized.trim() !== (english || '').trim();
}

export function isLocalizedToolReady(lang, toolSlug) {
  if (lang === 'en') return true;
  const key = `${lang}:${toolSlug}`;
  if (key in _readinessCache) return _readinessCache[key];
  const local = localeContents[lang]?.tools?.[toolSlug];
  const english = localeContents.en?.tools?.[toolSlug] || {};
  const ready = Boolean(
    local &&
    differs(local.metaTitle, english.metaTitle) &&
    differs(local.description, english.description) &&
    differs(local.whatIs, english.whatIs)
  );
  _readinessCache[key] = ready;
  return ready;
}

export function isLocalizedCategoryReady(lang, categoryId) {
  if (lang === 'en') return true;
  const key = `${lang}:cat:${categoryId}`;
  if (key in _readinessCache) return _readinessCache[key];
  const local = localeContents[lang]?.categories?.[categoryId];
  const english = localeContents.en?.categories?.[categoryId] || {};
  const ready = Boolean(local && differs(local.name, english.name) && differs(local.description, english.description));
  _readinessCache[key] = ready;
  return ready;
}

/** Locales (always including 'en') that have a reviewed, indexable version of a tool page. */
export function getReadyToolLocales(toolSlug, locales) {
  return locales.filter((code) => isLocalizedToolReady(code, toolSlug));
}

export function getReadyCategoryLocales(categoryId, locales) {
  return locales.filter((code) => isLocalizedCategoryReady(code, categoryId));
}

// ═══════════════════════════════════════════════════════
// MEMOIZATION CACHES — Compute once per language, reuse everywhere
// This is critical for Cloudflare Workers CPU time limits
// ═══════════════════════════════════════════════════════
const _allToolsCache = {};
const _categoryCache = {};

// Get all tools flat list (MEMOIZED)
export function getAllTools(lang = 'en') {
  if (_allToolsCache[lang]) return _allToolsCache[lang];

  const content = getLocaleContent(lang);
  const tools = [];
  for (const cat of CATEGORIES) {
    const catContent = content.categories[cat.id] || {};
    for (const tool of cat.tools) {
      const toolContent = content.tools[tool.slug] || {};
      tools.push({
        ...tool,
        name: toolContent.name || tool.name,
        description: toolContent.description || tool.description,
        categoryId: cat.id,
        categoryName: catContent.name || cat.name,
        categoryIcon: cat.icon,
        content: toolContent
      });
    }
  }
  _allToolsCache[lang] = tools;
  return tools;
}

// Helper: find tool by category + slug
export function getTool(categoryId, toolSlug, lang = 'en') {
  const cat = CATEGORIES.find(c => c.id === categoryId);
  if (!cat) return null;
  const tool = cat.tools.find(t => t.slug === toolSlug);
  if (!tool) return null;

  const content = getLocaleContent(lang);

  const toolContent = content.tools[toolSlug] || {};
  const catContent = content.categories[categoryId] || {};

  const mergedTool = {
    ...tool,
    name: toolContent.name || tool.name,
    description: toolContent.description || tool.description,
  };

  const mergedCat = {
    ...cat,
    name: catContent.name || cat.name,
  };

  return { ...mergedTool, category: mergedCat, content: toolContent };
}

// Helper: find category (MEMOIZED)
export function getCategory(categoryId, lang = 'en') {
  const cacheKey = `${categoryId}_${lang}`;
  if (_categoryCache[cacheKey]) return _categoryCache[cacheKey];

  const cat = CATEGORIES.find(c => c.id === categoryId);
  if (!cat) return null;

  const content = getLocaleContent(lang);
  const catContent = content.categories[categoryId] || {};
  const tools = cat.tools.map(t => {
    const toolContent = content.tools[t.slug] || {};
    return {
      ...t,
      name: toolContent.name || t.name,
      description: toolContent.description || t.description,
      content: toolContent
    };
  });

  const result = {
    ...cat,
    name: catContent.name || cat.name,
    description: catContent.description || cat.description,
    tools,
    content: catContent
  };
  _categoryCache[cacheKey] = result;
  return result;
}

// Helper: get related tools (same category, excluding current)
export function getRelatedTools(categoryId, currentSlug, lang = 'en', limit = 5) {
  const allTools = getAllTools(lang);
  return allTools
    .filter(t => t.categoryId === categoryId && t.slug !== currentSlug)
    .slice(0, limit);
}

// Helper: get tools from other categories for cross-linking
export function getCrossLinks(currentCategoryId, lang = 'en', limit = 4) {
  const allTools = getAllTools(lang);
  const otherCats = CATEGORIES.filter(c => c.id !== currentCategoryId);
  const links = [];
  const seenKeys = new Set();

  for (const cat of otherCats) {
    if (links.length >= limit) break;
    const firstToolInCat = allTools.find(t => t.categoryId === cat.id && !seenKeys.has(`${t.categoryId}-${t.slug}`));
    if (firstToolInCat) {
      seenKeys.add(`${firstToolInCat.categoryId}-${firstToolInCat.slug}`);
      links.push(firstToolInCat);
    }
  }
  return links;
}

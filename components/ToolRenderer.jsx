'use client';

// Picks and lazily loads the single tool component a page needs.
// Previously the tool page imported ~130 tool components statically, so
// every tool page downloaded all of them (~1.4 MB of JavaScript). Each
// entry here is its own chunk; SSR stays on so content is server-rendered.

import dynamic from 'next/dynamic';
import { BYTE_TOOLS } from '@/lib/byte-tool-config.mjs';
import { ALPHABET_TOOLS } from '@/lib/alphabet-translator.mjs';

const GrammarChecker = dynamic(() => import('@/components/tools/GrammarChecker'));
const SpellChecker = dynamic(() => import('@/components/tools/SpellChecker'));
const PunctuationChecker = dynamic(() => import('@/components/tools/PunctuationChecker'));
const OnlineTypingTool = dynamic(() => import('@/components/tools/OnlineTypingTool'));
const RhymingDictionary = dynamic(() => import('@/components/tools/RhymingDictionary'));
const AnagramGenerator = dynamic(() => import('@/components/tools/AnagramGenerator'));
const WordleFinder = dynamic(() => import('@/components/tools/WordleFinder'));
const ThesisGenerator = dynamic(() => import('@/components/tools/ThesisGenerator'));
const EssayOutliner = dynamic(() => import('@/components/tools/EssayOutliner'));
const ExtractEmails = dynamic(() => import('@/components/tools/ExtractEmails'));
const ExtractUrls = dynamic(() => import('@/components/tools/ExtractUrls'));
const ExtractPhones = dynamic(() => import('@/components/tools/ExtractPhones'));
const RemoveDuplicateLines = dynamic(() => import('@/components/tools/RemoveDuplicateLines'));
const RemoveLineBreaks = dynamic(() => import('@/components/tools/RemoveLineBreaks'));
const RemoveExtraSpaces = dynamic(() => import('@/components/tools/RemoveExtraSpaces'));
const BcryptGenerator = dynamic(() => import('@/components/tools/BcryptGenerator'));
const JwtDecoder = dynamic(() => import('@/components/tools/JwtDecoder'));
const UuidGenerator = dynamic(() => import('@/components/tools/UuidGenerator'));
const FindReplace = dynamic(() => import('@/components/tools/FindReplace'));
const RegexTester = dynamic(() => import('@/components/tools/RegexTester'));
const PlagiarismChecker = dynamic(() => import('@/components/tools/PlagiarismChecker'));
const VoiceConverter = dynamic(() => import('@/components/tools/VoiceConverter'));
const TransitionGenerator = dynamic(() => import('@/components/tools/TransitionGenerator'));
const TextCompare = dynamic(() => import('@/components/tools/TextCompare'));
const WordCounter = dynamic(() => import('@/components/tools/WordCounter'));
const UppercaseConverter = dynamic(() => import('@/components/tools/UppercaseConverter'));
const TitleCaseConverter = dynamic(() => import('@/components/tools/TitleCaseConverter'));
const JsonFormatter = dynamic(() => import('@/components/tools/JsonFormatter'));
const PiiRedactor = dynamic(() => import('@/components/tools/PiiRedactor'));
const PromptMinifier = dynamic(() => import('@/components/tools/PromptMinifier'));
const CaptionFormatter = dynamic(() => import('@/components/tools/CaptionFormatter'));
const JsonToMarkdown = dynamic(() => import('@/components/tools/JsonToMarkdown'));
const ViceCityHeadlineGenerator = dynamic(() => import('@/components/tools/ViceCityHeadlineGenerator'));
const ViceCityLicensePlate = dynamic(() => import('@/components/tools/ViceCityLicensePlate'));
const Gta6PcBuilder = dynamic(() => import('@/components/tools/Gta6PcBuilder'));
const ViceCitySpeculationMap = dynamic(() => import('@/components/tools/ViceCitySpeculationMap'));
const ViceCityRapSheet = dynamic(() => import('@/components/tools/ViceCityRapSheet'));
const ExcelEditor = dynamic(() => import('@/components/tools/ExcelEditor'));
const PdfTextEditor = dynamic(() => import('@/components/tools/PdfTextEditor'));
const MergePdfTool = dynamic(() => import('@/components/tools/MergePdfTool'));
const ImageTextEditor = dynamic(() => import('@/components/tools/ImageTextEditor'));
const WordDocumentEditor = dynamic(() => import('@/components/tools/WordDocumentEditor'));
const TextFileEditor = dynamic(() => import('@/components/tools/TextFileEditor'));
const TypingSpeedTest = dynamic(() => import('@/components/tools/TypingSpeedTest'));
const OnlineNotepad = dynamic(() => import('@/components/tools/OnlineNotepad'));
const SpeechToText = dynamic(() => import('@/components/tools/SpeechToText'));
const AITextHumanizer = dynamic(() => import('@/components/tools/AITextHumanizer'));
const TextToHandwriting = dynamic(() => import('@/components/tools/TextToHandwriting'));
const ImageCompressor = dynamic(() => import('@/components/tools/ImageCompressor'));
const ImageResizer = dynamic(() => import('@/components/tools/ImageResizer'));
const ImageConverter = dynamic(() => import('@/components/tools/ImageConverter'));
const UniversalImageConverter = dynamic(() => import('@/components/tools/UniversalImageConverter'));
const UniversalUnitConverter = dynamic(() => import('@/components/tools/UniversalUnitConverter'));
const UniversalDataConverter = dynamic(() => import('@/components/tools/UniversalDataConverter'));
const JpgToPdf = dynamic(() => import('@/components/tools/JpgToPdf'));
const PdfToJpg = dynamic(() => import('@/components/tools/PdfToJpg'));
const SplitPdf = dynamic(() => import('@/components/tools/SplitPdf'));
const PdfPageNumbers = dynamic(() => import('@/components/tools/PdfPageNumbers'));
const FlipbookMaker = dynamic(() => import('@/components/tools/FlipbookMaker'));
const ExcelToCsv = dynamic(() => import('@/components/tools/ExcelToCsv'));
const PdfDiffChecker = dynamic(() => import('@/components/tools/PdfDiffChecker'));
const ScreenshotToExcel = dynamic(() => import('@/components/tools/ScreenshotToExcel'));
const BankStatementAnalyzer = dynamic(() => import('@/components/tools/BankStatementAnalyzer'));
const ScannedPdfToData = dynamic(() => import('@/components/tools/ScannedPdfToData'));
const ScreenshotToDocument = dynamic(() => import('@/components/tools/ScreenshotToDocument'));
const PdfToMcq = dynamic(() => import('@/components/tools/PdfToMcq'));
const LectureToNotes = dynamic(() => import('@/components/tools/LectureToNotes'));
const DocumentToExcel = dynamic(() => import('@/components/tools/DocumentToExcel'));
const RupeesToWords = dynamic(() => import('@/components/tools/RupeesToWords'));
const AgeCalculator = dynamic(() => import('@/components/tools/AgeCalculator'));
const SalarySlipGenerator = dynamic(() => import('@/components/tools/SalarySlipGenerator'));
const RtiApplicationGenerator = dynamic(() => import('@/components/tools/RtiApplicationGenerator'));
const GstInvoiceGenerator = dynamic(() => import('@/components/tools/GstInvoiceGenerator'));
const GovDocTranslator = dynamic(() => import('@/components/tools/GovDocTranslator'));
const GovDocExtractor = dynamic(() => import('@/components/tools/GovDocExtractor'));
const RtiFirstAppeal = dynamic(() => import('@/components/tools/RtiFirstAppeal'));
const IncomeCertificateGenerator = dynamic(() => import('@/components/tools/IncomeCertificateGenerator'));
const RentAgreementGenerator = dynamic(() => import('@/components/tools/RentAgreementGenerator'));
const PfWithdrawalForm19 = dynamic(() => import('@/components/tools/PfWithdrawalForm19'));
const Form16Explainer = dynamic(() => import('@/components/tools/Form16Explainer'));
const BankStatementConverter = dynamic(() => import('@/components/tools/BankStatementConverter'));
const ContractAnalyzer = dynamic(() => import('@/components/tools/ContractAnalyzer'));
const BackgroundRemover = dynamic(() => import('@/components/tools/BackgroundRemover'));
const ResumeBuilder = dynamic(() => import('@/components/tools/ResumeBuilder'));
const JobApplicationAutoPack = dynamic(() => import('@/components/tools/JobApplicationAutoPack'));
const BankStatementReport = dynamic(() => import('@/components/tools/BankStatementReport'));
const PdfToWord = dynamic(() => import('@/components/tools/PdfToWord'));
const HeicToJpg = dynamic(() => import('@/components/tools/HeicToJpg'));
const PassportPhotoMaker = dynamic(() => import('@/components/tools/PassportPhotoMaker'));
const BatchPdfProcessor = dynamic(() => import('@/components/tools/BatchPdfProcessor'));
const PdfToExcel = dynamic(() => import('@/components/tools/PdfToExcel'));
const OcrUnlimited = dynamic(() => import('@/components/tools/OcrUnlimited'));
const PdfRedactor = dynamic(() => import('@/components/tools/PdfRedactor'));
const PdfWatermarkRemover = dynamic(() => import('@/components/tools/PdfWatermarkRemover'));
const PdfSummarizer = dynamic(() => import('@/components/tools/PdfSummarizer'));
const PdfCompressor = dynamic(() => import('@/components/tools/PdfCompressor'));
const MemeGenerator = dynamic(() => import('@/components/tools/MemeGenerator'));
const PasswordGenerator = dynamic(() => import('@/components/tools/PasswordGenerator'));
const ColorConverter = dynamic(() => import('@/components/tools/ColorConverter'));
const LoremIpsumGenerator = dynamic(() => import('@/components/tools/LoremIpsumGenerator'));
const PasswordStrengthAnalyzer = dynamic(() => import('@/components/tools/PasswordStrengthAnalyzer'));
const Base64EncodeDecode = dynamic(() => import('@/components/tools/Base64EncodeDecode'));
const MorseCodeTranslator = dynamic(() => import('@/components/tools/MorseCodeTranslator'));
const UrlEncodeDecode = dynamic(() => import('@/components/tools/UrlEncodeDecode'));
const HtmlEncodeDecode = dynamic(() => import('@/components/tools/HtmlEncodeDecode'));
const ByteConverter = dynamic(() => import('@/components/tools/ByteConverter'));
const AlphabetTranslator = dynamic(() => import('@/components/tools/AlphabetTranslator'));
const VideoConverter = dynamic(() => import('@/components/tools/VideoConverter'));
const ClientTool = dynamic(() => import('@/components/ClientTool'));

const REGISTRY = {
  'grammar-checker': ({ t, lang, toolSlug }) => <GrammarChecker t={t} />,
  'spell-checker': ({ t, lang, toolSlug }) => <SpellChecker t={t} />,
  'punctuation-checker': ({ t, lang, toolSlug }) => <PunctuationChecker t={t} lang={lang} />,
  'online-typing-tool': ({ t, lang, toolSlug }) => <OnlineTypingTool t={t} lang={lang} />,
  'rhyming-dictionary': ({ t, lang, toolSlug }) => <RhymingDictionary t={t} lang={lang} />,
  'anagram-generator': ({ t, lang, toolSlug }) => <AnagramGenerator t={t} lang={lang} />,
  'wordle-word-finder': ({ t, lang, toolSlug }) => <WordleFinder t={t} lang={lang} />,
  'thesis-statement-generator': ({ t, lang, toolSlug }) => <ThesisGenerator t={t} lang={lang} />,
  'essay-outliner': ({ t, lang, toolSlug }) => <EssayOutliner t={t} lang={lang} />,
  'plagiarism-checker': ({ t, lang, toolSlug }) => <PlagiarismChecker t={t} lang={lang} />,
  'active-passive-converter': ({ t, lang, toolSlug }) => <VoiceConverter t={t} lang={lang} />,
  'transition-word-generator': ({ t, lang, toolSlug }) => <TransitionGenerator t={t} lang={lang} />,
  'text-compare': ({ t, lang, toolSlug }) => <TextCompare t={t} lang={lang} />,
  'word-counter': ({ t, lang, toolSlug }) => <WordCounter t={t} lang={lang} />,
  'uppercase': ({ t, lang, toolSlug }) => <UppercaseConverter lang={lang} />,
  'lowercase': ({ t, lang, toolSlug }) => <UppercaseConverter lang={lang} mode="lowercase" />,
  'title-case': ({ t, lang, toolSlug }) => <TitleCaseConverter lang={lang} />,
  'json-formatter': ({ t, lang, toolSlug }) => <JsonFormatter t={t} lang={lang} />,
  'extract-emails': ({ t, lang, toolSlug }) => <ExtractEmails t={t} lang={lang} />,
  'extract-urls': ({ t, lang, toolSlug }) => <ExtractUrls t={t} lang={lang} />,
  'extract-phones': ({ t, lang, toolSlug }) => <ExtractPhones t={t} lang={lang} />,
  'remove-duplicate-lines': ({ t, lang, toolSlug }) => <RemoveDuplicateLines t={t} lang={lang} />,
  'remove-line-breaks': ({ t, lang, toolSlug }) => <RemoveLineBreaks lang={lang} />,
  'remove-extra-spaces': ({ t, lang, toolSlug }) => <RemoveExtraSpaces lang={lang} />,
  'bcrypt-generator': ({ t, lang, toolSlug }) => <BcryptGenerator t={t} lang={lang} />,
  'jwt-decoder': ({ t, lang, toolSlug }) => <JwtDecoder t={t} lang={lang} />,
  'uuid-generator': ({ t, lang, toolSlug }) => <UuidGenerator t={t} lang={lang} />,
  'find-replace': ({ t, lang, toolSlug }) => <FindReplace t={t} lang={lang} />,
  'regex-tester': ({ t, lang, toolSlug }) => <RegexTester t={t} lang={lang} />,
  'pii-redactor': ({ t, lang, toolSlug }) => <PiiRedactor t={t} lang={lang} />,
  'password-generator': ({ t, lang, toolSlug }) => <PasswordGenerator t={t} lang={lang} />,
  'color-converter': ({ t, lang, toolSlug }) => <ColorConverter t={t} lang={lang} />,
  'lorem-ipsum': ({ t, lang, toolSlug }) => <LoremIpsumGenerator t={t} lang={lang} />,
  'password-strength': ({ t, lang, toolSlug }) => <PasswordStrengthAnalyzer t={t} lang={lang} />,
  'base64-encode-decode': ({ t, lang, toolSlug }) => <Base64EncodeDecode t={t} lang={lang} />,
  'url-encode-decode': ({ t, lang, toolSlug }) => <UrlEncodeDecode t={t} lang={lang} />,
  'html-encode-decode': ({ t, lang, toolSlug }) => <HtmlEncodeDecode t={t} lang={lang} />,
  'morse-code': ({ t, lang, toolSlug }) => <MorseCodeTranslator t={t} lang={lang} />,
  'prompt-minifier': ({ t, lang, toolSlug }) => <PromptMinifier t={t} lang={lang} />,
  'caption-formatter': ({ t, lang, toolSlug }) => <CaptionFormatter t={t} lang={lang} />,
  'json-to-markdown': ({ t, lang, toolSlug }) => <JsonToMarkdown t={t} lang={lang} />,
  'vice-city-headline-generator': ({ t, lang, toolSlug }) => <ViceCityHeadlineGenerator t={t} lang={lang} />,
  'vice-city-license-plate': ({ t, lang, toolSlug }) => <ViceCityLicensePlate t={t} lang={lang} />,
  'gta-6-pc-requirements': ({ t, lang, toolSlug }) => <Gta6PcBuilder t={t} lang={lang} />,
  'vice-city-speculation-map': ({ t, lang, toolSlug }) => <ViceCitySpeculationMap t={t} lang={lang} />,
  'vice-city-rap-sheet': ({ t, lang, toolSlug }) => <ViceCityRapSheet t={t} lang={lang} />,
  'excel-editor': ({ t, lang, toolSlug }) => <ExcelEditor t={t} lang={lang} />,
  'pdf-text-editor': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} />,
  'merge-pdf': ({ t, lang, toolSlug }) => <MergePdfTool />,
  'annotate-pdf': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} initialMode="annotate" />,
  'sign-pdf': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} initialMode="sign" />,
  'redact-pdf': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} initialMode="redact" />,
  'watermark-pdf': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} initialMode="watermark" />,
  'compress-pdf': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} initialMode="compress" />,
  'protect-pdf': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} initialMode="protect" />,
  'image-text-editor': ({ t, lang, toolSlug }) => <ImageTextEditor t={t} lang={lang} />,
  'word-document-editor': ({ t, lang, toolSlug }) => <WordDocumentEditor t={t} lang={lang} />,
  'text-file-editor': ({ t, lang, toolSlug }) => <TextFileEditor t={t} lang={lang} />,
  'universal-file-editor': ({ t, lang, toolSlug }) => <PdfTextEditor t={t} lang={lang} />,
  'typing-speed-test': ({ t, lang, toolSlug }) => <TypingSpeedTest t={t} lang={lang} />,
  'online-notepad': ({ t, lang, toolSlug }) => <OnlineNotepad t={t} lang={lang} />,
  'speech-to-text': ({ t, lang, toolSlug }) => <SpeechToText t={t} lang={lang} />,
  'ai-text-humanizer': ({ t, lang, toolSlug }) => <AITextHumanizer t={t} lang={lang} />,
  'text-to-handwriting': ({ t, lang, toolSlug }) => <TextToHandwriting t={t} lang={lang} />,
  'compress-image': ({ t, lang, toolSlug }) => <ImageCompressor t={t} lang={lang} />,
  'resize-image': ({ t, lang, toolSlug }) => <ImageResizer t={t} lang={lang} />,
  'json-to-xml': ({ t, lang, toolSlug }) => <UniversalDataConverter from="json" to="xml" />,
  'xml-to-json': ({ t, lang, toolSlug }) => <UniversalDataConverter from="xml" to="json" />,
  'json-to-yaml': ({ t, lang, toolSlug }) => <UniversalDataConverter from="json" to="yaml" />,
  'yaml-to-json': ({ t, lang, toolSlug }) => <UniversalDataConverter from="yaml" to="json" />,
  'json-to-csv': ({ t, lang, toolSlug }) => <UniversalDataConverter from="json" to="csv" />,
  'csv-to-json': ({ t, lang, toolSlug }) => <UniversalDataConverter from="csv" to="json" />,
  'csv-to-xml': ({ t, lang, toolSlug }) => <UniversalDataConverter from="csv" to="xml" />,
  'xml-to-csv': ({ t, lang, toolSlug }) => <UniversalDataConverter from="xml" to="csv" />,
  'length-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="length" />,
  'weight-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="weight" />,
  'temperature-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="temperature" />,
  'area-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="area" />,
  'volume-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="volume" />,
  'speed-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="speed" />,
  'time-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="time" />,
  'data-storage-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="data" />,
  'pressure-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="pressure" />,
  'energy-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="energy" />,
  'power-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="power" />,
  'angle-converter': ({ t, lang, toolSlug }) => <UniversalUnitConverter type="angle" />,
  'convert-image': ({ t, lang, toolSlug }) => <ImageConverter t={t} lang={lang} />,
  'png-to-jpg': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="png" to="jpg" />,
  'jpg-to-png': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="jpg" to="png" />,
  'webp-to-jpg': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="webp" to="jpg" />,
  'webp-to-png': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="webp" to="png" />,
  'jpg-to-webp': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="jpg" to="webp" />,
  'png-to-webp': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="png" to="webp" />,
  'svg-to-png': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="svg" to="png" />,
  'svg-to-jpg': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="svg" to="jpg" />,
  'image-to-base64': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} to="base64" />,
  'base64-to-image': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="base64" to="jpg" />,
  'heic-to-png': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="heic" to="png" />,
  'gif-to-png': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="gif" to="png" />,
  'bmp-to-jpg': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="bmp" to="jpg" />,
  'ico-to-png': ({ t, lang, toolSlug }) => <UniversalImageConverter t={t} lang={lang} from="ico" to="png" />,
  'image-to-pdf': ({ t, lang, toolSlug }) => <JpgToPdf t={t} lang={lang} />,
  'jpg-to-pdf': ({ t, lang, toolSlug }) => <JpgToPdf t={t} lang={lang} />,
  'pdf-to-jpg': ({ t, lang, toolSlug }) => <PdfToJpg t={t} lang={lang} />,
  'split-pdf': ({ t, lang, toolSlug }) => <SplitPdf t={t} lang={lang} />,
  'pdf-page-numbers': ({ t, lang, toolSlug }) => <PdfPageNumbers t={t} lang={lang} />,
  'flipbook-maker': ({ t, lang, toolSlug }) => <FlipbookMaker />,
  'excel-to-csv': ({ t, lang, toolSlug }) => <ExcelToCsv t={t} lang={lang} />,
  'csv-to-excel': ({ t, lang, toolSlug }) => <ExcelToCsv t={t} lang={lang} />,
  'pdf-diff-checker': ({ t, lang, toolSlug }) => <PdfDiffChecker t={t} lang={lang} />,
  'screenshot-to-excel': ({ t, lang, toolSlug }) => <ScreenshotToExcel t={t} lang={lang} />,
  'bank-statement-analyzer': ({ t, lang, toolSlug }) => <BankStatementAnalyzer t={t} lang={lang} />,
  'scanned-pdf-to-data': ({ t, lang, toolSlug }) => <ScannedPdfToData t={t} lang={lang} />,
  'screenshot-to-document': ({ t, lang, toolSlug }) => <ScreenshotToDocument t={t} lang={lang} />,
  'pdf-to-mcq': ({ t, lang, toolSlug }) => <PdfToMcq t={t} lang={lang} />,
  'lecture-to-notes': ({ t, lang, toolSlug }) => <LectureToNotes t={t} lang={lang} />,
  'document-to-excel': ({ t, lang, toolSlug }) => <DocumentToExcel t={t} lang={lang} />,
  'rupees-to-words': ({ t, lang, toolSlug }) => <RupeesToWords t={t} lang={lang} />,
  'age-calculator': ({ t, lang, toolSlug }) => <AgeCalculator t={t} lang={lang} />,
  'salary-slip-generator': ({ t, lang, toolSlug }) => <SalarySlipGenerator t={t} lang={lang} />,
  'rti-application-generator': ({ t, lang, toolSlug }) => <RtiApplicationGenerator t={t} lang={lang} />,
  'gst-invoice-generator': ({ t, lang, toolSlug }) => <GstInvoiceGenerator t={t} lang={lang} />,
  'gov-doc-translator': ({ t, lang, toolSlug }) => <GovDocTranslator t={t} lang={lang} />,
  'gov-doc-extractor': ({ t, lang, toolSlug }) => <GovDocExtractor t={t} lang={lang} />,
  'rti-first-appeal': ({ t, lang, toolSlug }) => <RtiFirstAppeal t={t} lang={lang} />,
  'income-certificate-generator': ({ t, lang, toolSlug }) => <IncomeCertificateGenerator t={t} lang={lang} />,
  'rent-agreement-generator': ({ t, lang, toolSlug }) => <RentAgreementGenerator t={t} lang={lang} />,
  'pf-withdrawal-form-19': ({ t, lang, toolSlug }) => <PfWithdrawalForm19 t={t} lang={lang} />,
  'form-16-explainer': ({ t, lang, toolSlug }) => <Form16Explainer t={t} lang={lang} />,
  'bank-statement-converter': ({ t, lang, toolSlug }) => <BankStatementConverter t={t} lang={lang} />,
  'contract-analyzer': ({ t, lang, toolSlug }) => <ContractAnalyzer t={t} lang={lang} />,
  'remove-background': ({ t, lang, toolSlug }) => <BackgroundRemover t={t} lang={lang} />,
  'resume-builder': ({ t, lang, toolSlug }) => <ResumeBuilder t={t} lang={lang} />,
  'job-application-pack': ({ t, lang, toolSlug }) => <JobApplicationAutoPack t={t} lang={lang} />,
  'bank-statement-financial-report': ({ t, lang, toolSlug }) => <BankStatementReport t={t} lang={lang} />,
  'pdf-to-word': ({ t, lang, toolSlug }) => <PdfToWord t={t} lang={lang} />,
  'heic-to-jpg': ({ t, lang, toolSlug }) => <HeicToJpg t={t} lang={lang} />,
  'passport-photo-maker': ({ t, lang, toolSlug }) => <PassportPhotoMaker t={t} lang={lang} />,
  'meme-generator': ({ t, lang, toolSlug }) => <MemeGenerator t={t} lang={lang} />,
  'batch-pdf-processor': ({ t, lang, toolSlug }) => <BatchPdfProcessor t={t} lang={lang} />,
  'pdf-to-excel': ({ t, lang, toolSlug }) => <PdfToExcel t={t} lang={lang} />,
  'ocr-unlimited': ({ t, lang, toolSlug }) => <OcrUnlimited t={t} lang={lang} />,
  'pdf-redactor': ({ t, lang, toolSlug }) => <PdfRedactor t={t} lang={lang} />,
  'pdf-watermark-remover': ({ t, lang, toolSlug }) => <PdfWatermarkRemover t={t} lang={lang} />,
  'pdf-summarizer': ({ t, lang, toolSlug }) => <PdfSummarizer t={t} lang={lang} />,
  'pdf-compressor': ({ t, lang, toolSlug }) => <PdfCompressor t={t} lang={lang} />,
};

export default function ToolRenderer({ toolSlug, categoryId, t, lang }) {
  const render = REGISTRY[toolSlug];
  if (render) return render({ t, lang, toolSlug });
  if (BYTE_TOOLS[toolSlug]) return <ByteConverter key={toolSlug} toolSlug={toolSlug} lang={lang} />;
  if (ALPHABET_TOOLS[toolSlug]) return <AlphabetTranslator key={toolSlug} toolSlug={toolSlug} lang={lang} />;
  if (categoryId === 'video-converter-tools') return <VideoConverter key={toolSlug} toolSlug={toolSlug} lang={lang} t={t} />;
  return <ClientTool categoryId={categoryId} toolSlug={toolSlug} t={t} />;
}

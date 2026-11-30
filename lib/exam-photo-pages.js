import { SITE } from './tools-config';
import { generateAlternates, ogImageUrl, fitTitle, fitDescription, generateFAQSchema, generateBreadcrumbSchema } from './seo';
import { EXAMS, CHECKED_ON } from './exam-photo.mjs';

export const HUB_PATH = '/exam-photo-resizer';
const YEAR = CHECKED_ON.slice(0, 4);

export function examPath(slug) {
  return `${HUB_PATH}/${slug}`;
}

function uploadDocs(exam) {
  return Object.entries(exam.docs).filter(([, d]) => d.upload !== false);
}

export function describeDoc(doc) {
  if (doc.upload === false) return 'Captured live — no file upload';
  const px = doc.width ? `${doc.width} × ${doc.height} px` : 'No fixed pixel size';
  return `JPG · ${doc.minKB}–${doc.maxKB} KB · ${px}`;
}

export function examMetadata(lang, slug) {
  const exam = EXAMS[slug];
  const path = examPath(slug);
  const docs = uploadDocs(exam);
  const docNames = docs.map(([, d]) => d.label.split(' (')[0].toLowerCase());
  const title = `${exam.name} Photo & Signature Resizer ${YEAR} — Exact KB Size`;
  const sizes = docs.slice(0, 2).map(([, d]) => `${d.label.split(' (')[0].toLowerCase()} ${d.minKB}–${d.maxKB} KB`).join(', ');
  const what = docs.length > 2 ? 'photo, signature, thumb impression and declaration' : docNames.join(' and ');
  const description = fitDescription(`Resize your ${what} for ${exam.name}: ${sizes}. Free, works on your phone, files never leave your device.`);
  return pageMetadata(lang, path, title, description, ogImageUrl('exam', slug));
}

export function hubMetadata(lang) {
  const names = Object.values(EXAMS).map((e) => e.name).join(', ');
  return pageMetadata(
    lang,
    HUB_PATH,
    `Exam Photo & Signature Resizer ${YEAR} — UPSC, SSC, NEET, IBPS`,
    fitDescription(`Resize your photo and signature to the exact KB and pixel size for ${names}. Free, works on mobile, files never leave your device.`),
    ogImageUrl('exam', 'all'),
  );
}

function pageMetadata(lang, path, rawTitle, description, image) {
  const title = fitTitle(rawTitle);
  const socialTitle = typeof title === 'string' ? title : title.absolute;
  const canIndex = lang === 'en';
  return {
    title,
    description,
    alternates: generateAlternates(lang, path, { canonicalLocale: 'en', locales: ['en'] }),
    robots: {
      index: canIndex,
      follow: true,
      googleBot: { index: canIndex, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: `${SITE.url}${path}`,
      type: 'website',
      siteName: SITE.name,
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  };
}

export const COMMON_REJECTIONS = [
  'File size outside the allowed KB range — the most common reason an upload is refused.',
  'Wrong format: the form expects JPG/JPEG. A PNG renamed to .jpg can still be rejected.',
  'Blurred, dark or tilted photo, or shadows on the face or background.',
  'Cap, mask or dark glasses, or a face that is too small in the frame.',
  'Photo uploaded in the signature box, or a signature in capital letters.',
  'A selfie with a cluttered background instead of a plain white or light one.',
];

export function examFaqs(slug) {
  const exam = EXAMS[slug];
  const faqs = [];
  for (const [key, doc] of Object.entries(exam.docs)) {
    const name = doc.label.split(' (')[0];
    if (doc.upload === false) {
      faqs.push({ question: `Do I need to upload a photo for ${exam.name}?`, answer: `No. ${exam.summary}` });
      continue;
    }
    const px = doc.width ? ` at exactly ${doc.width} × ${doc.height} pixels` : '';
    faqs.push({
      question: `What is the ${exam.name} ${name.toLowerCase()} size in KB?`,
      answer: `The ${name.toLowerCase()} must be a JPG between ${doc.minKB} KB and ${doc.maxKB} KB${px}. ${doc.note} Confirm the limit in the official ${exam.name} notice before uploading, because limits can change between application cycles.`,
    });
    if (key === 'photo' && !doc.width) {
      faqs.push({
        question: `What pixel size should the ${exam.name} photo be?`,
        answer: `The ${exam.name} notice sets a file size range rather than fixed pixels. A clear passport-style crop of about ${Math.round(600 * doc.aspect)} × 600 pixels usually fits the range comfortably.`,
      });
    }
  }
  faqs.push({
    question: 'Is my photo uploaded to your server?',
    answer: 'No. The photo is cropped, resized and compressed in your browser, so it never leaves your phone or computer.',
  });
  faqs.push({
    question: 'My photo is below the minimum KB. What should I do?',
    answer: 'Use the original photo from your camera rather than a WhatsApp or screenshot copy, which are already heavily compressed. For exams without a fixed pixel size, the tool automatically uses a larger image to reach the minimum.',
  });
  return faqs;
}

export function examSchemas(slug) {
  const exam = EXAMS[slug];
  const url = `${SITE.url}${examPath(slug)}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': `${url}#webapp`,
      name: `${exam.name} Photo & Signature Resizer`,
      url,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (runs in the browser)',
      description: exam.summary,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      dateModified: CHECKED_ON,
    },
    generateFAQSchema(examFaqs(slug)),
    generateBreadcrumbSchema([
      { name: 'Home', url: SITE.url },
      { name: 'Exam Photo Resizer', url: `${SITE.url}${HUB_PATH}` },
      { name: exam.name, url },
    ]),
  ];
}

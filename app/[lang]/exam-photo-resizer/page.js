import Link from 'next/link';
import ExamPhotoResizer from '@/components/tools/ExamPhotoResizer';
import { EXAMS, EXAM_SLUGS, CHECKED_ON } from '@/lib/exam-photo.mjs';
import { hubMetadata, examPath, COMMON_REJECTIONS } from '@/lib/exam-photo-pages';
import { generateFAQSchema } from '@/lib/seo';
import s from './ExamPhoto.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return hubMetadata(lang);
}

const HUB_FAQS = [
  {
    question: 'How do I reduce my photo size to 20 KB or 50 KB for an exam form?',
    answer: 'Pick your exam, select your photo, adjust the crop and press resize. The tool converts it to JPG and finds the highest quality that fits the exam\'s KB range.',
  },
  {
    question: 'Is it safe to resize my photo and signature here?',
    answer: 'Yes. Everything happens in your browser. Your photo and signature are never uploaded to a server.',
  },
  {
    question: 'My exam is not listed. Can I still use the tool?',
    answer: 'Yes. Choose any exam, then type the minimum KB, maximum KB, width and height from your notification into the target fields.',
  },
];

export default function ExamPhotoHub() {
  const year = CHECKED_ON.slice(0, 4);
  return (
    <article className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(HUB_FAQS)) }} />

      <header className={s.hero}>
        <h1>Exam Photo &amp; Signature Resizer {year}</h1>
        <p className={s.lead}>
          Resize your photo, signature, thumb impression and declaration to the exact KB and pixel size your exam asks for.
          Free, works on your phone, and your files never leave your device.
        </p>
      </header>

      <section aria-labelledby="pick-heading">
        <h2 id="pick-heading">Choose your exam</h2>
        <ul className={s.examGrid}>
          {EXAM_SLUGS.map((slug) => (
            <li key={slug}>
              <Link href={examPath(slug)} className={s.examCard}>
                <strong>{EXAMS[slug].name}</strong>
                <span>{Object.values(EXAMS[slug].docs).map((d) => (d.upload === false ? `${d.label.split(' (')[0]}: live capture` : `${d.label.split(' (')[0]} ${d.minKB}–${d.maxKB} KB`)).join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tool-heading" className={s.toolSection}>
        <h2 id="tool-heading">Resize now</h2>
        <ExamPhotoResizer initialExam="ibps" />
      </section>

      <section aria-labelledby="reject-heading">
        <h2 id="reject-heading">Why exam photo uploads get rejected</h2>
        <ul className={s.list}>
          {COMMON_REJECTIONS.map((r) => <li key={r}>{r}</li>)}
        </ul>
        <p className={s.source}>
          Size limits are cross-checked against reports of each current notification ({CHECKED_ON}). Always confirm in your exam&apos;s
          official notice, because limits can change between application cycles.
        </p>
      </section>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading">FAQs</h2>
        {HUB_FAQS.map((f) => (
          <details key={f.question} className={s.faq}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </section>
    </article>
  );
}

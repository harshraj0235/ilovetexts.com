import Link from 'next/link';
import { notFound } from 'next/navigation';
import ExamPhotoResizer from '@/components/tools/ExamPhotoResizer';
import { EXAMS, EXAM_SLUGS, CHECKED_ON } from '@/lib/exam-photo.mjs';
import { examMetadata, examFaqs, examSchemas, describeDoc, examPath, HUB_PATH, COMMON_REJECTIONS } from '@/lib/exam-photo-pages';
import s from '../ExamPhoto.module.css';

export function generateStaticParams() {
  return EXAM_SLUGS.map((exam) => ({ lang: 'en', exam }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang, exam } = await params;
  if (!EXAMS[exam]) return {};
  return examMetadata(lang, exam);
}

export default async function ExamPhotoPage({ params }) {
  const { exam: slug } = await params;
  const exam = EXAMS[slug];
  if (!exam) notFound();
  const faqs = examFaqs(slug);
  const others = EXAM_SLUGS.filter((x) => x !== slug);
  const year = CHECKED_ON.slice(0, 4);

  return (
    <article className={s.page}>
      {examSchemas(slug).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href={HUB_PATH}>Exam Photo Resizer</Link> / <span>{exam.name}</span>
      </nav>

      <header className={s.hero}>
        <h1>{exam.name} Photo &amp; Signature Resizer {year}</h1>
        <p className={s.lead}>{exam.summary}</p>
      </header>

      <section aria-labelledby="spec-heading">
        <h2 id="spec-heading">{exam.name} upload size requirements</h2>
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Document</th><th scope="col">Format</th><th scope="col">File size</th><th scope="col">Dimensions</th></tr>
            </thead>
            <tbody>
              {Object.entries(exam.docs).map(([key, doc]) => (
                <tr key={key}>
                  <th scope="row">{doc.label}</th>
                  {doc.upload === false ? (
                    <td colSpan={3}>Captured live during the application — no upload</td>
                  ) : (
                    <>
                      <td>JPG / JPEG</td>
                      <td>{doc.minKB}–{doc.maxKB} KB</td>
                      <td>{doc.width ? `${doc.width} × ${doc.height} px` : 'Not fixed'}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.source}>
          Figures as reported from the current {exam.fullName} notice, cross-checked on {CHECKED_ON}. Limits can change with each
          new notification — always confirm in the <a href={exam.officialUrl} target="_blank" rel="noopener noreferrer">official {exam.name} website</a> before you submit.
        </p>
      </section>

      <section aria-labelledby="tool-heading" className={s.toolSection}>
        <h2 id="tool-heading">Resize your {exam.name} photo and signature</h2>
        <ExamPhotoResizer initialExam={slug} />
      </section>

      <section aria-labelledby="how-heading">
        <h2 id="how-heading">How to prepare your files</h2>
        <ol className={s.steps}>
          <li><strong>Take or scan the image.</strong> Use your phone camera in daylight against a plain white wall. For a signature, sign on plain white paper and photograph it from directly above.</li>
          <li><strong>Choose the document type</strong> above and select your image. Zoom and move the crop until the face or signature fills the frame neatly.</li>
          <li><strong>Resize.</strong> The tool crops, converts to JPG and picks the highest quality that fits the {exam.name} KB limit.</li>
          <li><strong>Check and download.</strong> Every check should show a green tick. Then upload the JPG in the {exam.name} application form.</li>
        </ol>
        <ul className={s.docNotes}>
          {Object.entries(exam.docs).map(([key, doc]) => (
            <li key={key}><strong>{doc.label}:</strong> {describeDoc(doc)}. {doc.note}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reject-heading">
        <h2 id="reject-heading">Why exam photo uploads get rejected</h2>
        <ul className={s.list}>
          {COMMON_REJECTIONS.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading">{exam.name} photo and signature FAQs</h2>
        {faqs.map((f) => (
          <details key={f.question} className={s.faq}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </section>

      <section aria-labelledby="other-heading">
        <h2 id="other-heading">Photo resizers for other exams</h2>
        <ul className={s.examGrid}>
          {others.map((x) => (
            <li key={x}>
              <Link href={examPath(x)} className={s.examCard}>
                <strong>{EXAMS[x].name}</strong>
                <span>{Object.values(EXAMS[x].docs).filter((d) => d.upload !== false).map((d) => `${d.label.split(' (')[0]} ${d.minKB}–${d.maxKB} KB`).join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={s.source}>
          Need a different size? Use the <Link href="/image-tools/passport-photo-maker">passport photo maker</Link>, <Link href="/image-tools/resize-image">image resizer</Link> or <Link href="/pdf-text-tools/compress-pdf">PDF compressor</Link>.
        </p>
      </section>
    </article>
  );
}

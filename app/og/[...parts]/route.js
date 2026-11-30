import { ImageResponse } from 'next/og';
import { CATEGORIES, getTool, getCategory, SITE } from '@/lib/tools-config';
import { EXAMS } from '@/lib/exam-photo.mjs';

// Social / Google Discover preview images.
// URL shapes (all end in .png so the locale proxy leaves them alone):
//   /og/tool/{category}/{tool}.png
//   /og/category/{category}.png
//   /og/blog/{slug}.png
//   /og/workflow/{slug}.png
//   /og/home.png

const PALETTE = [
  ['#4F46E5', '#7C3AED'],
  ['#0EA5E9', '#2563EB'],
  ['#059669', '#0D9488'],
  ['#DB2777', '#9333EA'],
  ['#EA580C', '#DC2626'],
  ['#0891B2', '#4F46E5'],
];

function pickColors(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

function titleFromSlug(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function resolve(parts) {
  const clean = parts.map((p) => decodeURIComponent(p).replace(/\.png$/, ''));
  const [kind, a, b] = clean;
  if (kind === 'tool' && a && b) {
    const tool = getTool(a, b, 'en');
    if (tool) return { eyebrow: tool.category.name, title: tool.name, subtitle: tool.description, seed: tool.slug };
  }
  if (kind === 'category' && a) {
    const cat = getCategory(a, 'en');
    if (cat) return { eyebrow: `${cat.tools.length} free tools`, title: cat.name, subtitle: cat.description, seed: cat.id };
  }
  if (kind === 'exam' && a) {
    const exam = EXAMS[a];
    if (exam) {
      const docs = Object.values(exam.docs).filter((d) => d.upload !== false);
      return { eyebrow: 'Exam photo resizer', title: `${exam.name} Photo & Signature`, subtitle: docs.map((d) => `${d.label.split(' (')[0]} ${d.minKB}–${d.maxKB} KB`).join(' · '), seed: a };
    }
    return { eyebrow: 'Free for students', title: 'Exam Photo & Signature Resizer', subtitle: 'UPSC · SSC · NEET · JEE · CUET · IBPS — exact KB and pixel sizes', seed: 'exam' };
  }
  if (kind === 'workflow' && a) {
    return { eyebrow: 'Free workflow', title: titleFromSlug(a), subtitle: 'Generate hundreds of print-ready documents from one spreadsheet', seed: a };
  }
  if (kind === 'blog' && a) {
    return { eyebrow: 'Guide', title: titleFromSlug(a), subtitle: 'Step-by-step guide with free online tools', seed: a };
  }
  const toolCount = CATEGORIES.reduce((n, c) => n + c.tools.length, 0);
  return {
    eyebrow: `${toolCount}+ free tools`,
    title: 'Free Online Text, PDF & Image Tools',
    subtitle: 'Fast, private, no signup. Works right in your browser.',
    seed: 'home',
  };
}

export const revalidate = 604800;

export async function GET(_request, { params }) {
  const { parts } = await params;
  const { eyebrow, title, subtitle, seed } = resolve(parts || []);
  const [c1, c2] = pickColors(seed);
  const titleSize = title.length > 40 ? 64 : title.length > 24 ? 76 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.18)',
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            T
          </div>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, opacity: 0.95 }}>{SITE.domain}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              textTransform: 'uppercase',
              letterSpacing: 3,
              opacity: 0.85,
              marginBottom: 18,
            }}
          >
            {eyebrow}
          </div>
          <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 800, lineHeight: 1.05, maxWidth: 1040 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 30, marginTop: 24, opacity: 0.9, maxWidth: 980, lineHeight: 1.35 }}>
            {subtitle.length > 120 ? `${subtitle.slice(0, 117)}…` : subtitle}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {['Free', 'No signup', 'Works in browser'].map((label) => (
            <div
              key={label}
              style={{
                display: 'flex',
                padding: '10px 22px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.18)',
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { 'Cache-Control': 'public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400' },
    }
  );
}

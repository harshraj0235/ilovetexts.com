// ═══════════════════════════════════════════════════════════════════════════
// Exam photo & signature upload specs + sizing logic.
//
// ACCURACY POLICY
// These figures are the values most consistently reported from each exam's
// current notification / information bulletin. They were cross-checked
// across several independent sources on CHECKED_ON, but the official sites
// could not be fetched from our build environment, so every page tells users
// to confirm against the linked official notice before uploading.
// Update CHECKED_ON and the numbers whenever a new notification is released.
// ═══════════════════════════════════════════════════════════════════════════

export const CHECKED_ON = '2026-11-30';

/**
 * Document spec fields:
 *  label        user-facing name
 *  minKB/maxKB  allowed file size range (inclusive)
 *  width/height exact pixel size, or null when the notice fixes no pixel size
 *  aspect       width/height ratio used for cropping when pixels are not fixed
 *  longSide     default longest side (px) when pixels are not fixed
 *  note         extra rule shown to the user
 *  maxLongSide  never enlarge beyond this (px) when chasing the minimum KB
 *  upload       false when the document is captured live, not uploaded
 */
export const EXAMS = {
  'upsc': {
    name: 'UPSC',
    fullName: 'UPSC Civil Services (IAS) and other UPSC exams',
    officialUrl: 'https://upsconline.nic.in',
    summary: 'UPSC asks for a JPG photo between 20 KB and 200 KB and a single JPG image containing your signature written three times, one below the other.',
    docs: {
      photo: { label: 'Photograph', minKB: 20, maxKB: 200, width: null, height: null, aspect: 3.5 / 4.5, longSide: 600,
        note: 'Recent colour photo, plain white background, face covering about three-quarters of the photo.' },
      signature: { label: 'Signature (3 signatures stacked)', minKB: 20, maxKB: 100, width: null, height: null, aspect: 1, longSide: 500, maxLongSide: 500,
        note: 'Sign three times one below the other on plain white paper in black ink, then scan or photograph the whole block as one image. The image should be 350–500 pixels.' },
    },
  },
  'ssc-cgl': {
    name: 'SSC CGL / CHSL',
    fullName: 'SSC Combined Graduate Level and CHSL',
    officialUrl: 'https://ssc.gov.in',
    summary: 'SSC now captures your photograph live through a webcam or phone camera during the application, so you do not upload a photo file. You still upload a JPG signature of 10–20 KB.',
    docs: {
      photo: { label: 'Photograph', upload: false,
        note: 'The photograph is captured live in the application form. Sit in good light in front of a plain light background, without a cap or glasses.' },
      signature: { label: 'Signature', minKB: 10, maxKB: 20, width: null, height: null, aspect: 6 / 2, longSide: 400,
        note: 'Sign in black ink on white paper. The signature area is about 6.0 cm × 2.0 cm. A signature in capital letters is not accepted.' },
    },
  },
  'neet-ug': {
    name: 'NEET UG',
    fullName: 'NEET UG (NTA)',
    officialUrl: 'https://neet.nta.nic.in',
    summary: 'The NEET UG bulletin asks for a JPG passport-size photo between 10 KB and 200 KB and a JPG signature between 10 KB and 100 KB. A live photo is also captured during the application.',
    docs: {
      photo: { label: 'Passport-size photograph', minKB: 10, maxKB: 200, width: null, height: null, aspect: 3.5 / 4.5, longSide: 600,
        note: 'Recent photo with a white background; face, including ears, should cover about 80% of the photo. No cap, mask or dark glasses.' },
      signature: { label: 'Signature', minKB: 10, maxKB: 100, width: null, height: null, aspect: 3, longSide: 450,
        note: 'Sign with a black pen on white paper.' },
    },
  },
  'jee-main': {
    name: 'JEE Main',
    fullName: 'JEE Main (NTA)',
    officialUrl: 'https://jeemain.nta.nic.in',
    summary: 'The JEE Main bulletin asks for a JPG photo between 10 KB and 200 KB and a JPG signature between 10 KB and 100 KB.',
    docs: {
      photo: { label: 'Photograph', minKB: 10, maxKB: 200, width: null, height: null, aspect: 3.5 / 4.5, longSide: 600,
        note: 'Recent colour photo with a white background; face, including ears, should cover about 80% of the photo.' },
      signature: { label: 'Signature', minKB: 10, maxKB: 100, width: null, height: null, aspect: 3, longSide: 450,
        note: 'Sign with a black pen on white paper.' },
    },
  },
  'cuet-ug': {
    name: 'CUET UG',
    fullName: 'CUET UG (NTA)',
    officialUrl: 'https://cuet.nta.nic.in',
    summary: 'The CUET UG bulletin asks for a JPG photo between 10 KB and 200 KB and a JPG signature between 10 KB and 50 KB.',
    docs: {
      photo: { label: 'Photograph', minKB: 10, maxKB: 200, width: null, height: null, aspect: 3.5 / 4.5, longSide: 600,
        note: 'Recent colour photo with a white background; face should cover about 80% of the photo. No mask.' },
      signature: { label: 'Signature', minKB: 10, maxKB: 50, width: null, height: null, aspect: 3, longSide: 450,
        note: 'Sign with a black pen on white paper.' },
    },
  },
  'ibps': {
    name: 'IBPS PO / Clerk',
    fullName: 'IBPS PO, Clerk, SO and RRB',
    officialUrl: 'https://www.ibps.in',
    summary: 'IBPS asks for four scanned documents with fixed pixel sizes: a 200×230 photo (20–50 KB), a 140×60 signature (10–20 KB), a 240×240 left thumb impression (20–50 KB) and an 800×400 handwritten declaration (50–100 KB).',
    docs: {
      photo: { label: 'Photograph', minKB: 20, maxKB: 50, width: 200, height: 230, aspect: 200 / 230,
        note: 'Recent colour passport-style photo with a light background.' },
      signature: { label: 'Signature', minKB: 10, maxKB: 20, width: 140, height: 60, aspect: 140 / 60,
        note: 'Sign in black ink on white paper. Signatures in capital letters are not accepted.' },
      thumb: { label: 'Left thumb impression', minKB: 20, maxKB: 50, width: 240, height: 240, aspect: 1,
        note: 'Use black or blue ink on white paper.' },
      declaration: { label: 'Handwritten declaration', minKB: 50, maxKB: 100, width: 800, height: 400, aspect: 2,
        note: 'Write the declaration text given in the notification yourself, in English, in black ink on white paper. Not in capital letters.' },
    },
  },
};

export const EXAM_SLUGS = Object.keys(EXAMS);

/** Output pixel size for a spec, given the source image size. */
export function getOutputSize(doc) {
  if (doc.width && doc.height) return { width: doc.width, height: doc.height };
  const aspect = doc.aspect || 1;
  const longSide = doc.longSide || 600;
  return aspect >= 1
    ? { width: longSide, height: Math.round(longSide / aspect) }
    : { width: Math.round(longSide * aspect), height: longSide };
}

/** Source rectangle for a centred "cover" crop with zoom (>=1) and offsets (-1..1). */
export function getCropRect(srcW, srcH, targetAspect, zoom = 1, offsetX = 0, offsetY = 0) {
  let cropW = srcW;
  let cropH = srcW / targetAspect;
  if (cropH > srcH) {
    cropH = srcH;
    cropW = srcH * targetAspect;
  }
  const z = Math.max(1, zoom);
  cropW /= z;
  cropH /= z;
  const maxX = (srcW - cropW) / 2;
  const maxY = (srcH - cropH) / 2;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  return {
    x: maxX + clamp(offsetX) * maxX,
    y: maxY + clamp(offsetY) * maxY,
    width: cropW,
    height: cropH,
  };
}

/**
 * Find a JPEG quality whose output falls inside [minKB, maxKB].
 * `encode(quality)` must resolve to a byte length. Prefers the highest
 * quality that fits under maxKB. Returns { quality, bytes, status } where
 * status is 'ok', 'too-small' (even max quality is below minKB) or
 * 'too-large' (even the lowest quality is above maxKB).
 */
export async function findQuality(encode, minKB, maxKB, { lo = 0.3, hi = 0.97, steps = 8 } = {}) {
  const min = minKB * 1024;
  const max = maxKB * 1024;

  const best = await encode(hi);
  if (best <= max) {
    return { quality: hi, bytes: best, status: best >= min ? 'ok' : 'too-small' };
  }
  const worst = await encode(lo);
  if (worst > max) return { quality: lo, bytes: worst, status: 'too-large' };

  // Binary search for the highest quality that is still <= max.
  let good = { quality: lo, bytes: worst };
  let a = lo;
  let b = hi;
  for (let i = 0; i < steps; i++) {
    const mid = (a + b) / 2;
    const bytes = await encode(mid);
    if (bytes <= max) {
      good = { quality: mid, bytes };
      a = mid;
    } else {
      b = mid;
    }
  }
  return { ...good, status: good.bytes >= min ? 'ok' : 'too-small' };
}

/**
 * Grow a JPEG to at least `targetBytes` by inserting COM (comment) segments
 * right after the SOI marker. Image data is untouched, so the picture is
 * identical and the file stays a valid JPEG. Needed when a portal fixes a
 * small pixel size (e.g. 200×230) but also demands a minimum file size that
 * those pixels cannot reach even at maximum quality.
 */
export function padJpeg(bytes, targetBytes) {
  const src = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (src[0] !== 0xff || src[1] !== 0xd8) throw new Error('Not a JPEG file');
  let missing = targetBytes - src.length;
  if (missing <= 0) return src;
  const segments = [];
  while (missing > 0) {
    // A segment is 2 marker bytes + 2 length bytes + payload (length field includes itself).
    const payload = Math.max(1, Math.min(65533, missing - 4));
    const seg = new Uint8Array(4 + payload);
    seg[0] = 0xff; seg[1] = 0xfe;
    seg[2] = ((payload + 2) >> 8) & 0xff; seg[3] = (payload + 2) & 0xff;
    seg.fill(0x20, 4); // spaces
    segments.push(seg);
    missing -= seg.length;
  }
  const total = src.length + segments.reduce((n, sgm) => n + sgm.length, 0);
  const out = new Uint8Array(total);
  out.set(src.subarray(0, 2), 0);
  let pos = 2;
  for (const sgm of segments) { out.set(sgm, pos); pos += sgm.length; }
  out.set(src.subarray(2), pos);
  return out;
}

export function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

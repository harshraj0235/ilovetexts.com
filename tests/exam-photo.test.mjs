import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, EXAM_SLUGS, getOutputSize, getCropRect, findQuality, padJpeg } from '../lib/exam-photo.mjs';

test('every exam spec is internally consistent', () => {
  assert.ok(EXAM_SLUGS.length >= 6);
  for (const slug of EXAM_SLUGS) {
    const exam = EXAMS[slug];
    assert.match(exam.officialUrl, /^https:\/\//, `${slug} needs an official link`);
    assert.ok(exam.summary.length > 40);
    for (const [key, doc] of Object.entries(exam.docs)) {
      if (doc.upload === false) continue;
      assert.ok(doc.minKB > 0 && doc.maxKB > doc.minKB, `${slug}.${key} KB range`);
      assert.ok((doc.width && doc.height) || doc.aspect > 0, `${slug}.${key} needs pixels or an aspect`);
    }
  }
});

test('fixed pixel specs are used exactly', () => {
  assert.deepEqual(getOutputSize(EXAMS.ibps.docs.photo), { width: 200, height: 230 });
  assert.deepEqual(getOutputSize(EXAMS.ibps.docs.declaration), { width: 800, height: 400 });
});

test('free-size specs keep the aspect ratio', () => {
  const portrait = getOutputSize({ aspect: 3.5 / 4.5, longSide: 600 });
  assert.equal(portrait.height, 600);
  assert.equal(portrait.width, Math.round(600 * 3.5 / 4.5));
  const wide = getOutputSize({ aspect: 3, longSide: 450 });
  assert.deepEqual(wide, { width: 450, height: 150 });
});

test('crop rect is centred, matches aspect and stays inside the image', () => {
  const r = getCropRect(1000, 1000, 0.5);
  assert.equal(r.width / r.height, 0.5);
  assert.equal(r.x, 250);
  assert.equal(r.y, 0);
  const zoomed = getCropRect(1000, 1000, 1, 2, 1, -1);
  assert.equal(zoomed.width, 500);
  assert.equal(zoomed.x, 500);
  assert.equal(zoomed.y, 0);
  assert.ok(zoomed.x + zoomed.width <= 1000);
});

test('quality search lands inside the KB range when possible', async () => {
  // Simulated encoder: size grows linearly with quality (5 KB..105 KB).
  const encode = async (q) => Math.round((5 + q * 100) * 1024);
  const r = await findQuality(encode, 20, 50);
  assert.equal(r.status, 'ok');
  assert.ok(r.bytes >= 20 * 1024 && r.bytes <= 50 * 1024);
  // Prefers the highest quality that fits: close to the 50 KB ceiling.
  assert.ok(r.bytes > 45 * 1024);
});

test('quality search reports when the target cannot be met', async () => {
  const tiny = async () => 3 * 1024;
  assert.equal((await findQuality(tiny, 10, 20)).status, 'too-small');
  const huge = async () => 900 * 1024;
  assert.equal((await findQuality(huge, 10, 20)).status, 'too-large');
});

test('padJpeg reaches the target size without touching image data', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xdb, 1, 2, 3, 0xff, 0xd9]);
  const padded = padJpeg(jpeg, 150000); // forces more than one 64 KB segment
  assert.equal(padded.length, 150000);
  assert.deepEqual([...padded.subarray(0, 2)], [0xff, 0xd8]);
  // Every inserted segment is a well-formed COM marker with a correct length.
  let pos = 2;
  while (padded[pos] === 0xff && padded[pos + 1] === 0xfe) {
    const len = (padded[pos + 2] << 8) | padded[pos + 3];
    assert.ok(len >= 3 && len <= 65535);
    pos += 2 + len;
  }
  assert.deepEqual([...padded.subarray(pos)], [...jpeg.subarray(2)]);
  assert.equal(padJpeg(jpeg, 4).length, jpeg.length);
  assert.throws(() => padJpeg(new Uint8Array([1, 2, 3]), 100));
});

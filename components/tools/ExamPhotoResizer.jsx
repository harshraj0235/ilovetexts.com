'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EXAMS, EXAM_SLUGS, getOutputSize, getCropRect, findQuality, padJpeg, formatKB } from '@/lib/exam-photo.mjs';
import styles from './ExamPhotoResizer.module.css';

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This file could not be opened as an image. Use a JPG or PNG.')); };
    img.src = url;
  });
}

function drawCrop(canvas, img, size, crop) {
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext('2d');
  // JPEG has no transparency: fill white first so transparent PNGs do not turn black.
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size.width, size.height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, crop.x, crop.y, crop.width, crop.height, 0, 0, size.width, size.height);
}

function toBlob(canvas, quality) {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', quality));
}

export default function ExamPhotoResizer({ initialExam = 'ibps', initialDoc }) {
  const [examSlug, setExamSlug] = useState(EXAMS[initialExam] ? initialExam : 'ibps');
  const exam = EXAMS[examSlug];
  const docKeys = Object.keys(exam.docs);
  const [docKey, setDocKey] = useState(initialDoc && exam.docs[initialDoc] ? initialDoc : docKeys.find((k) => exam.docs[k].upload !== false) || docKeys[0]);
  const doc = exam.docs[docKey] || exam.docs[docKeys[0]];

  // User edits to the target are stored per exam+document; defaults come from the spec.
  const specKey = `${examSlug}:${docKey}`;
  const [overrides, setOverrides] = useState({});
  const target = useMemo(() => {
    if (doc.upload === false) return null;
    const size = getOutputSize(doc);
    return { minKB: doc.minKB, maxKB: doc.maxKB, width: size.width, height: size.height, fixed: Boolean(doc.width), ...overrides[specKey] };
  }, [doc, overrides, specKey]);
  const setTarget = (next) => setOverrides((prev) => ({ ...prev, [specKey]: { ...prev[specKey], ...next } }));
  const [source, setSource] = useState(null); // { img, url, name }
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const previewRef = useRef(null);
  const workRef = useRef(null);
  const resultUrlRef = useRef(null);

  const changeExam = (slug) => {
    setExamSlug(slug);
    const keys = Object.keys(EXAMS[slug].docs);
    setDocKey(keys.find((k) => EXAMS[slug].docs[k].upload !== false) || keys[0]);
  };

  const onFile = useCallback(async (file) => {
    if (!file) return;
    setError('');
    setResult(null);
    try {
      const loaded = await loadImage(file);
      setSource((prev) => { if (prev?.url) URL.revokeObjectURL(prev.url); return { ...loaded, name: file.name }; });
      setZoom(1); setOffsetX(0); setOffsetY(0);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  const crop = useMemo(() => {
    if (!source || !target) return null;
    return getCropRect(source.img.naturalWidth, source.img.naturalHeight, target.width / target.height, zoom, offsetX, offsetY);
  }, [source, target, zoom, offsetX, offsetY]);

  // Live preview of the crop.
  useEffect(() => {
    if (!source || !crop || !previewRef.current || !target) return;
    const scale = 240 / Math.max(target.width, target.height);
    drawCrop(previewRef.current, source.img, { width: Math.round(target.width * scale), height: Math.round(target.height * scale) }, crop);
  }, [source, crop, target]);

  const process = async () => {
    if (!source || !crop || !target) return;
    if (!(target.minKB > 0 && target.maxKB > target.minKB && target.width > 0 && target.height > 0)) {
      setError('Check the target size: minimum KB must be lower than maximum KB, and width and height must be above zero.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const canvas = workRef.current;
      let size = { width: Math.round(target.width), height: Math.round(target.height) };
      let found;
      let blob;
      // When the notice fixes no pixel size, a too-small file can be fixed by
      // using a larger image instead of padding the file.
      for (let attempt = 0; attempt < 4; attempt++) {
        drawCrop(canvas, source.img, size, crop);
        const cache = new Map();
        const encode = async (q) => {
          const key = q.toFixed(4);
          if (!cache.has(key)) cache.set(key, await toBlob(canvas, q));
          return cache.get(key).size;
        };
        found = await findQuality(encode, target.minKB, target.maxKB);
        blob = await toBlob(canvas, found.quality);
        const cap = doc.maxLongSide || Infinity;
        if (found.status !== 'too-small' || target.fixed || Math.max(size.width, size.height) * 1.35 > cap) break;
        size = { width: Math.round(size.width * 1.35), height: Math.round(size.height * 1.35) };
      }
      let padding = 0;
      if (found.status === 'too-small') {
        // Fixed pixel sizes (e.g. IBPS 200×230) can be too small to reach the
        // minimum KB. Pad with a JPEG comment: pixels are unchanged.
        const padTo = Math.ceil(target.minKB * 1024) + 512;
        const padded = padJpeg(new Uint8Array(await blob.arrayBuffer()), padTo);
        padding = padded.length - blob.size;
        blob = new Blob([padded], { type: 'image/jpeg' });
        found = { ...found, status: blob.size <= target.maxKB * 1024 ? 'ok' : 'too-large' };
      }
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
      const url = URL.createObjectURL(blob);
      resultUrlRef.current = url;
      setResult({ specKey, url, bytes: blob.size, width: size.width, height: size.height, status: found.status, quality: found.quality, padding });
    } catch (e) {
      setError('Something went wrong while resizing. Try a different photo.');
    } finally {
      setBusy(false);
    }
  };

  const fileBase = `${examSlug}-${docKey}`;
  const current = result && result.specKey === specKey && target ? result : null;
  const inRange = current && current.bytes >= target.minKB * 1024 && current.bytes <= target.maxKB * 1024;

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        <label className={styles.field}>
          <span>Exam</span>
          <select value={examSlug} onChange={(e) => changeExam(e.target.value)}>
            {EXAM_SLUGS.map((slug) => <option key={slug} value={slug}>{EXAMS[slug].name}</option>)}
          </select>
        </label>
        <div className={styles.tabs} role="tablist" aria-label="Document type">
          {docKeys.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={key === docKey}
              className={key === docKey ? styles.tabActive : styles.tab}
              onClick={() => setDocKey(key)}
            >
              {exam.docs[key].label}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.note}>{doc.note}</p>

      {doc.upload === false ? (
        <div className={styles.liveNotice}>
          <strong>No photo file is uploaded for {exam.name}.</strong> The photograph is captured live during the application, so there is nothing to resize. Choose the signature tab to prepare your signature.
        </div>
      ) : target && (
        <>
          <fieldset className={styles.targetGrid}>
            <legend>Target (from the {exam.name} notice — you can edit it)</legend>
            <label className={styles.field}><span>Min KB</span><input type="number" min="1" value={target.minKB} onChange={(e) => setTarget({ ...target, minKB: Number(e.target.value) })} /></label>
            <label className={styles.field}><span>Max KB</span><input type="number" min="1" value={target.maxKB} onChange={(e) => setTarget({ ...target, maxKB: Number(e.target.value) })} /></label>
            <label className={styles.field}><span>Width px</span><input type="number" min="20" value={target.width} onChange={(e) => setTarget({ ...target, width: Number(e.target.value) })} /></label>
            <label className={styles.field}><span>Height px</span><input type="number" min="20" value={target.height} onChange={(e) => setTarget({ ...target, height: Number(e.target.value) })} /></label>
          </fieldset>
          {!target.fixed && <p className={styles.hint}>The notice does not fix a pixel size, so this is a sensible default. If the file comes out too small, a larger image is used automatically.</p>}

          <label
            className={styles.drop}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files?.[0]); }}
          >
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => onFile(e.target.files?.[0])} />
            <strong>{source ? `Selected: ${source.name}` : `Choose your ${doc.label.toLowerCase()}`}</strong>
            <span>JPG, PNG or WEBP · processed on your device, never uploaded</span>
          </label>

          {source && (
            <div className={styles.editor}>
              <div className={styles.previewBox}>
                <canvas ref={previewRef} className={styles.preview} aria-label="Crop preview" />
              </div>
              <div className={styles.sliders}>
                <label className={styles.field}><span>Zoom</span><input type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} /></label>
                <label className={styles.field}><span>Move left / right</span><input type="range" min="-1" max="1" step="0.01" value={offsetX} onChange={(e) => setOffsetX(Number(e.target.value))} /></label>
                <label className={styles.field}><span>Move up / down</span><input type="range" min="-1" max="1" step="0.01" value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} /></label>
                <button type="button" className={styles.primary} onClick={process} disabled={busy}>
                  {busy ? 'Resizing…' : `Resize to ${target.minKB}–${target.maxKB} KB`}
                </button>
              </div>
            </div>
          )}
          <canvas ref={workRef} hidden />

          {error && <p className={styles.error} role="alert">{error}</p>}

          {current && (
            <div className={styles.result} aria-live="polite">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.url} alt={`Resized ${doc.label}`} className={styles.resultImg} />
              <div>
                <ul className={styles.checks}>
                  <li className={styles.pass}>JPG format</li>
                  <li className={inRange ? styles.pass : styles.fail}>
                    File size {formatKB(current.bytes)} {inRange ? `(within ${target.minKB}–${target.maxKB} KB)` : `(target ${target.minKB}–${target.maxKB} KB)`}
                  </li>
                  <li className={styles.pass} data-testid="output-dims">{current.width} × {current.height} px</li>
                </ul>
                {current.padding > 0 && <p className={styles.hint}>At {current.width} × {current.height} px the picture itself is smaller than {target.minKB} KB, so {formatKB(current.padding)} of blank file padding was added to meet the minimum. The image is unchanged.</p>}
                {current.status === 'too-large' && <p className={styles.warn}>Even at the lowest quality this image is above the maximum. Reduce the width and height, then try again.</p>}
                <a className={styles.primary} href={current.url} download={`${fileBase}.jpg`}>Download JPG</a>
                <p className={styles.hint}>Before submitting, check the preview on the application form. Confirm limits in the <a href={exam.officialUrl} target="_blank" rel="noopener noreferrer">official {exam.name} notice</a>.</p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

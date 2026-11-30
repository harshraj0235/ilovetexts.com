'use client';
// ═══════════════════════════════════════════════════════
// RatingWidget.jsx — personal star rating + share actions
//
// Ratings are stored only in this visitor's browser. They are NOT an
// aggregate of real users, so this widget never shows invented totals
// and no aggregateRating structured data is emitted from it (fabricated
// review markup violates Google's structured-data spam policies).
// ═══════════════════════════════════════════════════════
import { useState, useEffect, useCallback } from 'react';

const LS_PREFIX = 'ilt_rating_';

function getRatingData(slug) {
  try {
    const raw = localStorage.getItem(LS_PREFIX + slug);
    const data = raw ? JSON.parse(raw) : null;
    // Old versions seeded fake totals; keep only the visitor's own rating.
    return { myRating: Number(data?.myRating) || 0 };
  } catch { return { myRating: 0 }; }
}

function saveRatingData(slug, data) {
  try {
    localStorage.setItem(LS_PREFIX + slug, JSON.stringify(data));
  } catch {}
}

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent! 🎉'];

export default function RatingWidget({ toolSlug, toolName, lang = 'en' }) {
  const [hovered,      setHovered]      = useState(0);
  const [myRating,     setMyRating]     = useState(0);
  const [ratingData,   setRatingData]   = useState(null);
  const [showActions,  setShowActions]  = useState(false);
  const [copyDone,     setCopyDone]     = useState(false);
  const [mounted,      setMounted]      = useState(false);

  useEffect(() => {
    setMounted(true);
    const data = getRatingData(toolSlug);
    if (data) { setRatingData(data); setMyRating(data.myRating || 0); }
  }, [toolSlug]);

  const handleRate = useCallback((stars) => {
    if (!mounted) return;
    const updated = { myRating: stars };
    saveRatingData(toolSlug, updated);
    setRatingData(updated);
    setMyRating(stars);
    setShowActions(true);
  }, [mounted, toolSlug]);

  const handleBookmark = useCallback(() => {
    // Triggers browser bookmark dialog — return visits = positive signal
    try {
      if (window.sidebar && window.sidebar.addPanel) {
        window.sidebar.addPanel(document.title, window.location.href, '');
      } else if (window.external && ('AddFavorite' in window.external)) {
        window.external.AddFavorite(window.location.href, document.title);
      } else {
        // Modern browsers — tell user the shortcut
        alert(`Press ${navigator.userAgent.includes('Mac') ? 'Cmd+D' : 'Ctrl+D'} to bookmark this tool!`);
      }
    } catch { alert(`Press Ctrl+D (or Cmd+D on Mac) to bookmark this tool!`); }
  }, []);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2000);
    } catch {}
  }, []);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${toolName} — Free Online Tool`,
          text: `Check out this free ${toolName} tool — no signup, works instantly in the browser!`,
          url: window.location.href,
        });
      } catch {}
    } else {
      handleCopyLink();
    }
  }, [toolName, handleCopyLink]);

  const activeStars   = hovered || myRating;

  if (!mounted) return null;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: '10px', padding: '20px 24px',
      background: 'var(--bg-section)',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-lg)',
      textAlign: 'center',
      transition: 'all 0.3s',
    }}>

      {/* ── Header ── */}
      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
        {myRating > 0 ? `⭐ You rated: ${LABELS[myRating]}` : `Rate ${toolName}`}
      </div>

      {/* ── Stars ── */}
      <div
        style={{ display: 'flex', gap: '4px' }}
        onMouseLeave={() => setHovered(0)}
        role="group"
        aria-label={`Rate ${toolName} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map(star => {
          const filled = star <= activeStars;
          return (
            <button
              key={star}
              onClick={() => handleRate(star)}
              onMouseEnter={() => setHovered(star)}
              aria-label={`${star} star${star !== 1 ? 's' : ''}`}
              title={LABELS[star]}
              style={{
                background: 'none', border: 'none', padding: '2px',
                cursor: 'pointer', fontSize: '1.9rem', lineHeight: 1,
                color: filled ? '#f59e0b' : 'var(--border-light)',
                transform: hovered === star ? 'scale(1.2)' : 'scale(1)',
                transition: 'transform 0.12s, color 0.12s',
                filter: filled ? 'drop-shadow(0 1px 4px rgba(245,158,11,0.55))' : 'none',
              }}
            >★</button>
          );
        })}
      </div>

      {/* Hover label */}
      {hovered > 0 && (
        <div style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 600, minHeight: '1.2em' }}>
          {LABELS[hovered]}
        </div>
      )}

      {/* Prompt */}
      {!myRating && !showActions && (
        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
          Click a star to rate this tool
        </div>
      )}

      {/* ── POST-RATING CTA PANEL ── */}
      {showActions && (
        <div style={{
          width: '100%',
          marginTop: '4px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          animation: 'ilt-fadein 0.35s ease',
        }}>
          {/* Thank you */}
          <div style={{
            fontSize: '0.82rem', fontWeight: 700, color: '#16a34a',
            padding: '6px 12px',
            background: 'rgba(22,163,74,0.08)',
            borderRadius: '20px',
            border: '1px solid rgba(22,163,74,0.2)',
          }}>
            ✓ Thanks! Save or share this tool:
          </div>

          {/* Secondary row */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {/* Bookmark */}
            <button
              onClick={handleBookmark}
              title="Bookmark this tool to come back later"
              style={{
                flex: 1, padding: '8px 8px',
                borderRadius: '8px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-main)',
                color: 'var(--text-primary)',
                fontWeight: 600, fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '5px',
              }}
            >
              🔖 Bookmark
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              title="Share this tool"
              style={{
                flex: 1, padding: '8px 8px',
                borderRadius: '8px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-main)',
                color: 'var(--text-primary)',
                fontWeight: 600, fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '5px',
              }}
            >
              📤 Share
            </button>

            {/* Copy link */}
            <button
              onClick={handleCopyLink}
              title="Copy link to clipboard"
              style={{
                flex: 1, padding: '8px 8px',
                borderRadius: '8px',
                border: `1px solid ${copyDone ? '#16a34a' : 'var(--border-light)'}`,
                background: copyDone ? 'rgba(22,163,74,0.08)' : 'var(--bg-main)',
                color: copyDone ? '#16a34a' : 'var(--text-primary)',
                fontWeight: 600, fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '5px',
                transition: 'all 0.2s',
              }}
            >
              {copyDone ? '✓ Copied' : '🔗 Copy'}
            </button>
          </div>

          {/* Hide actions */}
          <button
            onClick={() => setShowActions(false)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '0.72rem', color: 'var(--text-tertiary)',
              textDecoration: 'underline', padding: 0,
            }}
          >
            Dismiss
          </button>
        </div>
      )}

      <style>{`
        @keyframes ilt-fadein {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

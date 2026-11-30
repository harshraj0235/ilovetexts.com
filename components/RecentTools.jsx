'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function RecentTools() {
  const [recentTools, setRecentTools] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const params = useParams();
  const lang = params?.lang || 'en';

  useEffect(() => {
    // Name and icon are saved with each entry by ToolLayout, so this widget
    // does not need to load the whole tool catalogue into the browser.
    let stored = [];
    try {
      stored = JSON.parse(localStorage.getItem('ilt-recent-tools') || '[]');
    } catch { /* storage unavailable */ }
    const titleFromSlug = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const items = stored
      .filter((item) => item && item.categoryId && item.slug)
      .slice(0, 5)
      .map((item) => ({ ...item, name: item.name || titleFromSlug(item.slug), icon: item.icon || '🛠️' }));
    // localStorage is only available after hydration, so this must run in an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRecentTools(items);
  }, []);

  if (recentTools.length === 0) return null;

  const lp = (path) => lang === 'en' ? path : `/${lang}${path}`;

  return (
    <div className={`recent-tools-widget ${isExpanded ? 'expanded' : ''}`}>
      <button
        className="recent-tools-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-label={isExpanded ? 'Collapse recent tools' : 'Expand recent tools'}
        title="Recently Used Tools"
      >
        <span className="recent-tools-icon" role="img" aria-label="clock">🕐</span>
        {isExpanded && <span className="recent-tools-label">Recent</span>}
      </button>

      {isExpanded && (
        <div className="recent-tools-list">
          <h4>Recently Used</h4>
          {recentTools.map((tool) => (
            <Link
              key={`${tool.categoryId}-${tool.slug}`}
              href={lp(`/${tool.categoryId}/${tool.slug}`)}
              className="recent-tool-item"
              onClick={() => setIsExpanded(false)}
            >
              <span className="recent-tool-item-icon" role="img" aria-label={tool.name}>
                {tool.icon}
              </span>
              <span className="recent-tool-item-name">{tool.name}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

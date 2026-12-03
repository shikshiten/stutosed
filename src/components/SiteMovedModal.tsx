'use client';

import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Sparkles, X } from 'lucide-react';

const NEW_WEBSITE_URL = 'https://web.stutosed.workers.dev/';

export const SiteMovedModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-moved-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        background: 'rgba(20, 20, 19, 0.58)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '440px',
          borderRadius: 'var(--r-xl, 18px)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--sh-player)',
          padding: '28px 24px 24px',
          position: 'relative',
          color: 'var(--text)',
        }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close notice"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-card-subtle)',
            border: '1px solid var(--border)',
            color: 'var(--text-muted)',
            cursor: 'pointer',
          }}
        >
          <X width={16} height={16} />
        </button>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: 'var(--r-pill, 9999px)',
            background: 'var(--accent-dim, rgba(204, 120, 92, 0.14))',
            color: 'var(--accent)',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.02em',
            marginBottom: '14px',
          }}
        >
          <Sparkles width={14} height={14} />
          <span>IMPORTANT NOTICE</span>
        </div>

        <h2
          id="site-moved-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            fontWeight: 700,
            lineHeight: 1.25,
            margin: '0 0 10px 0',
            color: 'var(--text)',
          }}
        >
          This Website Has Moved
        </h2>

        <p
          style={{
            fontSize: '14.5px',
            lineHeight: 1.6,
            color: 'var(--text-muted)',
            margin: '0 0 20px 0',
          }}
        >
          Stutosed has shifted to a new website address with all the latest batches, lectures, PDFs, and faster streaming. Please continue on our new website below.
        </p>

        <div
          style={{
            padding: '10px 14px',
            borderRadius: 'var(--r-md, 10px)',
            background: 'var(--bg-card-subtle)',
            border: '1px solid var(--border)',
            fontSize: '13px',
            color: 'var(--text-muted)',
            marginBottom: '18px',
            wordBreak: 'break-all',
          }}
        >
          New URL:{' '}
          <strong style={{ color: 'var(--text)' }}>{NEW_WEBSITE_URL}</strong>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a
            href={NEW_WEBSITE_URL}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              padding: '12px 18px',
              borderRadius: 'var(--r-lg, 14px)',
              background: 'var(--accent)',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '14.5px',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <span>Visit New Website (Stutosed)</span>
            <ArrowRight width={16} height={16} />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              width: '100%',
              padding: '10px 16px',
              borderRadius: 'var(--r-lg, 14px)',
              background: 'var(--bg-card-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '13.5px',
              cursor: 'pointer',
            }}
          >
            <span>Stay on Old Site</span>
            <ExternalLink width={14} height={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

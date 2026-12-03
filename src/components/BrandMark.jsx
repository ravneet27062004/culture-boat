import React from 'react';

/**
 * Maritime emblem set derived from Cultre Boat's three brand marks:
 * Anchor (Design), Bubbles (Social), and Lighthouse (PR).
 */
export function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className="inline-flex items-center gap-2.5 text-white" aria-hidden="true">
        {/* Anchor */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v14" />
          <path d="M8 10h8" />
          <path d="M5 14a7 7 0 0 0 14 0" />
          <path d="M4 15l1-1 1.5 1.5" />
          <path d="M20 15l-1-1-1.5 1.5" />
        </svg>
        {/* Bubbles */}
        <svg width="20" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="15" cy="8" r="5" />
          <path d="M13.5 6.5a2.5 2.5 0 0 1 2.2-.7" />
          <circle cx="7" cy="14.5" r="3" />
          <circle cx="11" cy="20" r="1.2" fill="currentColor" />
        </svg>
        {/* Lighthouse */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l3.5 3h-7L12 3z" />
          <rect x="9" y="6" width="6" height="4" />
          <path d="M9 10l-1.5 11h9L15 10" />
          <path d="M8.5 14.5l7-2" />
          <path d="M8 18.5l7.5-2" />
          <path d="M3 7l3 .7M3 10l3-.5M21 7l-3 .7M21 10l-3-.5" />
        </svg>
      </span>
      {!compact && (
        <span className="font-condensed tracking-[0.22em] text-lg sm:text-xl text-white uppercase leading-none">
          Cultre Boat
        </span>
      )}
    </span>
  );
}

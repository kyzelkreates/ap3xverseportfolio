/**
 * ScrollToTop — Global scroll reset utility
 *
 * Since this is a single-page app with anchor/hash navigation (no React Router),
 * this module exports:
 *   1. scrollToSection(id)   — smooth-scroll to a section with sticky-header offset
 *   2. scrollToTop()         — instant scroll to page top (for page-load / logo clicks)
 *   3. usePageLoadTop()      — hook that fires on mount to guarantee top-of-page on load
 *
 * Usage:
 *   import { scrollToSection, scrollToTop } from './ScrollToTop.jsx';
 */

import { useEffect } from 'react';

const HEADER_HEIGHT = 70; // px — matches sticky header height

/**
 * Scroll to a section by id, offsetting for the sticky header.
 * Accepts either '#id' or 'id'.
 */
export function scrollToSection(id) {
  const cleanId = id.replace(/^#/, '');
  if (!cleanId || cleanId === 'top') {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(cleanId);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
  }
}

/**
 * Instantly reset to top of page (no animation — avoids scroll jank on load).
 */
export function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

/**
 * Hook: fires once on mount to ensure the page starts at top.
 * Use in App.jsx or any top-level component.
 */
export function usePageLoadTop() {
  useEffect(() => {
    // Short timeout lets React paint the DOM first, then snap to top.
    const id = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 0);
    return () => clearTimeout(id);
  }, []);
}

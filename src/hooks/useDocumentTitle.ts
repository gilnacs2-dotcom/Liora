import { useEffect } from 'react';
import { STORE_CONFIG } from '../config';

export function useDocumentTitle(title?: string, description?: string) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${STORE_CONFIG.brandName}`
      : `${STORE_CONFIG.brandName} — Everyday Skincare, Makeup, Hair & Body Care`;
    document.title = fullTitle;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);
}

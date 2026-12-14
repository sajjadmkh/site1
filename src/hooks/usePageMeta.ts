import { useEffect } from 'react';

/** Sets the document title and meta description per page (Persian SEO). */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;

    if (!description) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', description);
  }, [title, description]);
}

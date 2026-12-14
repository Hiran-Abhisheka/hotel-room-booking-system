// Sets the document title (and optional meta description) for a page.
import { useEffect } from 'react';

export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');

      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }

      tag.setAttribute('content', description);
    }
  }, [title, description]);
}

// In-memory cache to prevent duplicate requests across renders
const coverCache = new Map<string, string | null>();

/**
 * Resolves a book cover URL using Open Library.
 * Adds an AbortController timeout (3 seconds) so slow/hanging responses
 * gracefully abort immediately instead of leaving the UI in an infinite loading state.
 */
export async function getBookCoverUrl(title: string, author?: string): Promise<string | null> {
  const cacheKey = `${title.toLowerCase().trim()}|${(author || '').toLowerCase().trim()}`;
  if (coverCache.has(cacheKey)) {
    return coverCache.get(cacheKey) || null;
  }

  // Clean title for search
  const cleanTitle = title.split(/[:;(/]/)[0].trim();
  if (!cleanTitle) {
    coverCache.set(cacheKey, null);
    return null;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500); // 2.5s maximum timeout

  try {
    const params = new URLSearchParams({
      title: cleanTitle,
      limit: '1',
      fields: 'cover_i,isbn',
    });

    if (author && author.trim()) {
      const firstAuthor = author.split(/[,&]/)[0].trim();
      if (firstAuthor) {
        params.append('author', firstAuthor);
      }
    }

    const res = await fetch(`https://openlibrary.org/search.json?${params.toString()}`, {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      coverCache.set(cacheKey, null);
      return null;
    }

    const data = await res.json();
    const doc = data?.docs?.[0];

    if (doc?.cover_i) {
      const coverUrl = `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg?default=false`;
      coverCache.set(cacheKey, coverUrl);
      return coverUrl;
    }

    if (doc?.isbn && doc.isbn.length > 0) {
      const coverUrl = `https://covers.openlibrary.org/b/isbn/${doc.isbn[0]}-M.jpg?default=false`;
      coverCache.set(cacheKey, coverUrl);
      return coverUrl;
    }

    coverCache.set(cacheKey, null);
    return null;
  } catch {
    clearTimeout(timeoutId);
    coverCache.set(cacheKey, null);
    return null;
  }
}

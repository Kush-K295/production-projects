import { useState, type FormEvent } from 'react';
import { searchBooks } from './services/api';
import type { Book } from './types/book';
import { BookCover } from './components/BookCover';

export function App() {
  const [query, setQuery] = useState('');
  const [nresults, setNresults] = useState(5);
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await searchBooks(query, nresults);
      setResults(data.results || []);
    } catch (err: any) {
      const detail = err.response?.data?.detail;
      const msg = typeof detail === 'string' ? detail : err.message || 'Error connecting to search service';
      setError(msg);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col">

      <section className="bg-[#00001a] border-b border-[#1b2247] py-4 px-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-3">
          <img
            src="/kitabkosh.png"
            alt="KitabKosh - Semantic Book Search"
            className="h-11 sm:h-12 w-auto object-contain shrink-0"
          />
          <form onSubmit={handleSearch} className="flex-1 w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <label className="text-sm font-semibold text-slate-200 sm:pr-1 whitespace-nowrap self-center sm:self-auto">
              Search
            </label>

            <select
              aria-label="Search Collection"
              className="bg-[#0a0f2c] border border-[#24305e] text-slate-200 text-xs px-3 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
            >
              <option className="bg-[#0a0f2c] text-slate-100">Library catalog</option>
            </select>

            <div className="flex-1 relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter title, author, subject, or academic concept (e.g. data structures, digital electronics)..."
                className="w-full bg-[#0a0f2c] border border-[#24305e] text-white placeholder:text-slate-400 text-sm px-3.5 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition-colors"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-[#0a0f2c] border border-[#24305e] px-2.5 py-1.5 rounded-md text-xs text-slate-300">
                <span>Top:</span>
                <select
                  aria-label="Result count limit"
                  value={nresults}
                  onChange={(e) => setNresults(Number(e.target.value))}
                  className="bg-[#0a0f2c] font-bold text-[#60a5fa] focus:outline-none cursor-pointer"
                >
                  <option value={5} className="bg-[#0a0f2c] text-slate-100">5</option>
                  <option value={10} className="bg-[#0a0f2c] text-slate-100">10</option>
                  <option value={20} className="bg-[#0a0f2c] text-slate-100">20</option>
                  <option value={50} className="bg-[#0a0f2c] text-slate-100">50</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-50 text-white font-semibold text-sm px-5 py-2 rounded-md transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {loading ? (
                  <span className="text-xs">Searching...</span>
                ) : (
                  <>
                    <span>Go</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      <div className="bg-[#f5f8fa] border-b border-slate-200 px-4 py-1.5 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <span className="text-[#006699] hover:underline cursor-pointer">Home</span>
          <span>&rsaquo;</span>
          <span className="text-slate-700 font-medium">Catalog Search</span>
        </div>
      </div>

      <main className="max-w-7xl w-full mx-auto px-4 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">

        <section className="lg:col-span-6 space-y-4">
          {error && (
            <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded">
              <span className="font-bold">Notice: </span> {error}
            </div>
          )}

          {loading && (
            <div className="space-y-3">
              <div className="text-xs text-slate-500 italic mb-2">Querying multilingual library catalog...</div>
              {[...Array(3)].map((_, i) => (
                <div key={i} className="border border-slate-200 rounded p-4 bg-white animate-pulse">
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-100 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-slate-100 rounded w-1/4"></div>
                </div>
              ))}
            </div>
          )}

          {!loading && hasSearched && (
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <h3 className="text-base font-bold text-[#00388d]">
                  Catalog Search Results ({results.length})
                </h3>
                <span className="text-xs text-slate-500">
                  Showing top {nresults} matches
                </span>
              </div>

              {results.length === 0 ? (
                <div className="p-6 text-center border border-slate-200 rounded bg-slate-50 text-slate-600 text-sm">
                  No records matching your search query were found in the library catalog.
                </div>
              ) : (
                <div className="space-y-3">
                  {results.map((book, idx) => (
                    <div
                      key={idx}
                      className="border border-slate-200 hover:border-[#0088cc] rounded p-4 bg-white shadow-2xs transition-colors flex gap-4 items-start"
                    >
                      <BookCover title={book.title} author={book.author} year={book.year} />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-base font-bold text-[#006699] hover:underline cursor-pointer leading-snug">
                            {idx + 1}. {book.title}
                          </h4>
                          {book.edition && (
                            <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200 shrink-0">
                              Ed: {book.edition}
                            </span>
                          )}
                        </div>

                        <div className="mt-2 text-xs text-slate-700 space-y-1">
                          {book.author && (
                            <div>
                              <span className="font-semibold text-slate-800">Author:</span> {book.author}
                            </div>
                          )}
                          {book.publisher && (
                            <div>
                              <span className="font-semibold text-slate-800">Publisher:</span> {book.publisher}
                            </div>
                          )}
                          {book.year && (
                            <div>
                              <span className="font-semibold text-slate-800">Year:</span> {book.year}
                            </div>
                          )}
                        </div>

                        {book.accession_nos && book.accession_nos.filter(Boolean).length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center flex-wrap gap-1.5">
                            <span className="text-[11px] font-semibold text-slate-500 mr-1">
                              Accession No(s):
                            </span>
                            {book.accession_nos.filter(Boolean).map((acc, aIdx) => (
                              <span
                                key={aIdx}
                                className="text-[11px] font-mono bg-[#f0f7fb] text-[#006699] border border-[#d0e5f2] px-1.5 py-0.5 rounded"
                              >
                                {acc}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}


        </section>


      </main>

      <footer className="bg-slate-100 border-t border-slate-200 py-4 px-4 text-xs text-center text-slate-600 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; Jaypee University of Information Technology &bull; Learning Resource Centre</span>
          <span>KitabKosh Multilingual Semantic OPAC System</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

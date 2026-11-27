import React, { useState, useEffect } from 'react';
import { getBookCoverUrl } from '../services/openLibrary';
import { Bookmark } from 'lucide-react';

interface BookCoverProps {
  title: string;
  author?: string;
  year?: string;
}

// Sophisticated academic color palettes matching university library monographs
const ACADEMIC_PALETTES = [
  { bg: 'from-[#0d3b66] to-[#001e3d]', accent: '#f4d35e', spine: '#082542', tag: 'bg-blue-900/60' }, // Navy / Gold
  { bg: 'from-[#6b2737] to-[#3a0e18]', accent: '#f7b05b', spine: '#2b0a12', tag: 'bg-red-900/60' },   // Burgundy / Ochre
  { bg: 'from-[#1b4332] to-[#081c15]', accent: '#74c69d', spine: '#05140d', tag: 'bg-emerald-900/60' }, // Forest Green / Mint
  { bg: 'from-[#2b2d42] to-[#14151f]', accent: '#ef233c', spine: '#0e0f17', tag: 'bg-slate-800/80' }, // Oxford Slate / Crimson
  { bg: 'from-[#4a1c40] to-[#240b1f]', accent: '#e0a96d', spine: '#190615', tag: 'bg-purple-900/60' }, // Royal Plum / Sand
  { bg: 'from-[#1f4e5b] to-[#0c242b]', accent: '#a8dadc', spine: '#07181d', tag: 'bg-teal-900/60' },   // Deep Teal / Sky
  { bg: 'from-[#5c4033] to-[#2c1c14]', accent: '#d4a373', spine: '#1a100b', tag: 'bg-amber-950/60' }, // Vintage Leather / Tan
];

// Hash function to consistently assign a theme based on book title
function getPalette(title: string) {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash << 5) - hash + title.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % ACADEMIC_PALETTES.length;
  return ACADEMIC_PALETTES[index];
}

export const BookCover: React.FC<BookCoverProps> = ({ title, author, year }) => {
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setImgFailed(false);

    getBookCoverUrl(title, author)
      .then((url) => {
        if (!isMounted) return;
        if (url) {
          setCoverUrl(url);
        } else {
          setImgFailed(true);
        }
      })
      .catch(() => {
        if (isMounted) setImgFailed(true);
      });

    return () => {
      isMounted = false;
    };
  }, [title, author]);

  // If real cover is found and hasn't errored out, display it
  if (coverUrl && !imgFailed) {
    return (
      <div className="w-18 h-26 sm:w-22 sm:h-32 rounded shadow-md overflow-hidden border border-slate-300 bg-white shrink-0 flex items-center justify-center transition-transform hover:scale-105 duration-200">
        <img
          src={coverUrl}
          alt={`Cover of ${title}`}
          onError={() => setImgFailed(true)}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Instant Custom Academic Book Jacket
  const palette = getPalette(title);
  const firstAuthor = author ? author.split(/[,&]/)[0].trim() : '';

  return (
    <div
      className={`w-18 h-26 sm:w-22 sm:h-32 rounded-r shadow-md bg-gradient-to-br ${palette.bg} p-2 flex flex-col justify-between shrink-0 relative overflow-hidden select-none border-t border-r border-b border-white/10 group transition-transform hover:scale-105 duration-200`}
      style={{
        boxShadow: 'inset 4px 0 6px -2px rgba(0,0,0,0.6), 2px 3px 6px rgba(0,0,0,0.25)',
      }}
    >
      {/* Book Spine crease effect */}
      <div
        className="absolute left-0 top-0 bottom-0 w-2.5 opacity-40 border-r border-black/30 pointer-events-none"
        style={{ backgroundColor: palette.spine }}
      />

      {/* Top Header / University Badge */}
      <div className="pl-1.5 flex items-center justify-between text-[7px] font-bold tracking-widest text-white/60 uppercase">
        <span className="truncate">JUIT LRC</span>
        <Bookmark className="w-2.5 h-2.5 opacity-40" />
      </div>

      {/* Center: Title & Subject */}
      <div className="pl-1.5 my-auto">
        <p
          className="text-[9px] sm:text-[10px] font-bold leading-tight line-clamp-3 font-serif drop-shadow-xs"
          style={{ color: palette.accent }}
        >
          {title}
        </p>
      </div>

      {/* Bottom Footer: Author & Year */}
      <div className="pl-1.5 border-t border-white/10 pt-1 flex items-center justify-between text-[7px] text-white/70">
        <span className="truncate max-w-[55px] font-medium" title={author}>
          {firstAuthor || 'Academic Resource'}
        </span>
        {year && <span className="font-mono text-white/50">{year}</span>}
      </div>
    </div>
  );
};

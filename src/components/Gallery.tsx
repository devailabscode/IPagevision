import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Download, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryImage } from '../types';

interface GalleryProps {
  images: GalleryImage[];
}

// Images per row and how long one full scroll takes. The last row takes whatever is left.
const ROWS = [
  { count: 2, seconds: 20 },
  { count: 6, seconds: 60 },
  { count: 4, seconds: 50 },
  { count: Infinity, seconds: 40 },
];

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const [lightbox, setLightbox] = useState<{ row: GalleryImage[]; index: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = lightbox !== null;

  let start = 0;
  const rows = ROWS.map(({ count, seconds }) => {
    const row = images.slice(start, start + count);
    start += count;
    return { row, seconds };
  }).filter(({ row }) => row.length > 0);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback((by: number) => {
    setLightbox((l) => l && { ...l, index: (l.index + by + l.row.length) % l.row.length });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen, step, close]);

  const selected = lightbox && lightbox.row[lightbox.index];

  return (
    <div className="bg-black py-8 overflow-hidden">
      {rows.map(({ row, seconds }, r) => (
        <div key={r} className="gallery-row relative mb-4 last:mb-0 overflow-hidden">
          <div className={`gallery-track ${r % 2 ? 'is-right' : ''}`} style={{ animationDuration: `${seconds}s` }}>
            {/* The row is drawn twice so the scroll loops without a gap; the copy is hidden from screen readers. */}
            {[...row, ...row].map((image, i) => {
              const isCopy = i >= row.length;
              return (
                <button
                  type="button"
                  key={`${image.id}-${i}`}
                  className="relative overflow-hidden group flex-shrink-0 mx-1 cursor-pointer text-left h-[300px] w-[80vw] md:h-[500px] md:w-[calc(50vw-1rem)]"
                  aria-label={`View ${image.title}, ${image.subtitle}`}
                  aria-hidden={isCopy || undefined}
                  tabIndex={isCopy ? -1 : undefined}
                  onClick={(e) => {
                    openerRef.current = e.currentTarget;
                    setLightbox({ row, index: i % row.length });
                  }}
                >
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></span>
                  <span className="absolute bottom-0 left-0 p-6 text-white">
                    <span className="block text-xl font-bold">{image.title}</span>
                    <span className="block text-gray-300">{image.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title}, ${selected.subtitle}`}
          className="fixed inset-0 bg-black bg-opacity-90 z-[60] flex flex-col items-center justify-center p-4"
          onClick={close}
        >
          <div className="absolute top-4 right-4 flex items-center gap-4 z-10" onClick={(e) => e.stopPropagation()}>
            <a
              href={selected.full}
              download
              className="p-2 text-white hover:text-gray-300 transition-colors"
              aria-label="Download image"
              title="Download image"
            >
              <Download size={24} />
            </a>
            <button ref={closeRef} type="button" className="p-2 text-white hover:text-gray-300 transition-colors" onClick={close} aria-label="Close">
              <X size={28} />
            </button>
          </div>

          <button
            type="button"
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-black/40 hover:bg-white/10 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" />
          </button>
          <button
            type="button"
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-black/40 hover:bg-white/10 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />
          </button>

          <img
            key={selected.id}
            src={selected.full}
            alt={`${selected.title}, ${selected.subtitle}`}
            className="max-h-[78vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="mt-4 text-center text-white">
            <p className="text-2xl font-bold">{selected.title}</p>
            <p className="text-gray-300">{selected.subtitle}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;

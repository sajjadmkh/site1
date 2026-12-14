import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';

type LightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const isOpen = index !== null;

  useEffect(() => {
    if (index === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onIndexChange((index + 1) % items.length);
      if (event.key === 'ArrowRight') onIndexChange((index - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onClose, onIndexChange]);

  const item = index !== null ? items[index] : null;

  return createPortal(
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal-deep/96 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`نمایش تصویر: ${item.caption}`}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <p className="text-xs text-bone/70 sm:text-sm">
              {item.caption}
              <span className="mx-2 text-gold">/</span>
              {(index ?? 0) + 1} از {items.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن نمایش تصویر"
              className="inline-flex size-11 items-center justify-center rounded-[2px] border border-bone/20 text-bone/80 transition-colors hover:border-gold hover:text-gold"
            >
              <X className="size-5" strokeWidth={1.6} />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16"
            onClick={onClose}
          >
            <motion.img
              key={item.id}
              src={item.src}
              alt={item.alt}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[78vh] w-auto max-w-full rounded-[2px] object-contain shadow-2xl"
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onIndexChange(((index ?? 0) - 1 + items.length) % items.length);
                  }}
                  aria-label="تصویر قبلی"
                  className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-charcoal/60 text-bone/80 transition-colors hover:border-gold hover:text-gold sm:right-6"
                >
                  <ArrowRight className="size-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onIndexChange(((index ?? 0) + 1) % items.length);
                  }}
                  aria-label="تصویر بعدی"
                  className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-bone/20 bg-charcoal/60 text-bone/80 transition-colors hover:border-gold hover:text-gold sm:left-6"
                >
                  <ArrowLeft className="size-5" strokeWidth={1.6} />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

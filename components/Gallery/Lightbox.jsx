'use client';

import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import styles from './Lightbox.module.scss';

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null && items[index];
  const closeRef = useRef(null);
  const touchX = useRef(null);

  const go = useCallback(
    (dir) => onChange((index + dir + items.length) % items.length),
    [index, items.length, onChange]
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [open, go, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeRef} className={styles.close} onClick={onClose} aria-label="Close image viewer">
            <X size={22} strokeWidth={1.6} />
          </button>

          <AnimatePresence mode="wait">
            <motion.figure
              key={items[index].src}
              className={styles.figure}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.imgWrap}>
                <Image src={items[index].src} alt={items[index].alt} fill sizes="90vw" className={styles.img} />
              </div>
              <figcaption>
                <span>{items[index].caption}{items[index].season && ` · ${items[index].season}`}</span>
                <span className={styles.count}>
                  {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <button className={`${styles.nav} ${styles.prev}`} onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous image">
            <ChevronLeft size={22} strokeWidth={1.6} />
          </button>
          <button className={`${styles.nav} ${styles.next}`} onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next image">
            <ChevronRight size={22} strokeWidth={1.6} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

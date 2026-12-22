'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Photo from '@/components/ui/Photo';
import styles from './StaySection.module.scss';

/**
 * Photo slideshow for a stay card: arrows, dots and swipe on touch screens.
 * Fills its positioned parent (the card's .media frame).
 */
export default function RoomSlides({ photos = [], name, sizes }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const reduce = useReducedMotion();
  const count = photos.length;
  if (!count) return null;

  const go = (step) => setIndex((i) => (i + step + count) % count);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      className={styles.slides}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${name} photos`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (startX.current = null)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className={styles.slide}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${count}`}
        >
          <Photo image={photos[index]} sizes={sizes} />
        </motion.div>
      </AnimatePresence>

      {count > 1 && (
        <>
          <button type="button" className={styles.arrow} data-dir="prev" onClick={() => go(-1)} aria-label="Previous photo">
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button type="button" className={styles.arrow} data-dir="next" onClick={() => go(1)} aria-label="Next photo">
            <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <div className={styles.dots}>
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

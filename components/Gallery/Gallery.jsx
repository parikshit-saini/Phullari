'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { gallery } from '@/data/websiteContent';
import { galleryImages } from '@/data/images';
import Photo from '@/components/ui/Photo';
import Lightbox from './Lightbox';
import styles from './Gallery.module.scss';

// Filter order: places first, then the seasons. Each photo's `season` field holds its filter.
const SEASON_ORDER = ['Rooms', 'Washrooms', 'Common Room', 'Trekking', 'Spring', 'Summer', 'Autumn', 'Winter'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);

  const seasons = useMemo(() => SEASON_ORDER.filter((s) => galleryImages.some((g) => g.season === s)), []);
  const counts = useMemo(
    () => Object.fromEntries(seasons.map((s) => [s, galleryImages.filter((g) => g.season === s).length])),
    [seasons]
  );
  const items = filter === 'All' ? galleryImages : galleryImages.filter((g) => g.season === filter);

  return (
    <section id="gallery" className={styles.section} aria-label="Photo gallery">
      <div className={styles.filters} role="tablist" aria-label="Filter photos">
        {['All', ...seasons].map((s) => (
          <button
            key={s}
            role="tab"
            aria-selected={filter === s}
            className={styles.filter}
            onClick={() => setFilter(s)}
          >
            {s === 'All' ? gallery.allLabel : s}
            <span className={styles.count}>{s === 'All' ? galleryImages.length : counts[s]}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={filter}
          className={styles.grid}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((img, i) => (
            <li key={img.src} className={styles.item} style={{ aspectRatio: `${img.width} / ${img.height}` }}>
              <button className={styles.open} onClick={() => setIndex(i)} aria-label={`Enlarge photo: ${img.caption}`}>
                <Photo image={img} sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 560px) 50vw, 100vw" />
                <span className={styles.meta}>
                  <span>
                    <small>{img.season}</small>
                    {img.caption}
                  </span>
                  <span className={styles.expand} aria-hidden="true">
                    <Expand size={16} strokeWidth={1.75} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  );
}

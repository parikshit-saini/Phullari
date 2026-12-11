'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { gallery } from '@/data/websiteContent';
import { teaserImages } from '@/data/images';
import Photo from '@/components/ui/Photo';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './GalleryTeaser.module.scss';

// Fanned layout: rotation and lift per card, centre card raised.
const fan = [
  { r: -8, y: 40 },
  { r: -4, y: 12 },
  { r: 0, y: -12 },
  { r: 4, y: 12 },
  { r: 8, y: 40 },
];

export default function GalleryTeaser() {
  const reduce = useReducedMotion();
  return (
    <section className={styles.section} aria-labelledby="teaser-title">
      <div className={styles.head}>
        <SectionHeading
          id="teaser-title"
          align="center"
          label={gallery.teaserLabel}
          lead={gallery.teaserLead}
          accent={gallery.teaserAccent}
          intro={gallery.intro}
        />
      </div>

      <div className={styles.fan}>
        {teaserImages.map((img, i) => (
          <motion.div
            key={img.src}
            className={styles.card}
            data-i={i}
            initial={reduce ? false : { opacity: 0, y: 120, rotate: 0 }}
            whileInView={{ opacity: 1, y: fan[i].y, rotate: fan[i].r }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.1, delay: Math.abs(i - 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/gallery" aria-label="Open the gallery" className={styles.link} tabIndex={i === 2 ? 0 : -1}>
              <Photo image={img} sizes="(min-width: 1024px) 22vw, 40vw" />
            </Link>
          </motion.div>
        ))}
      </div>

      <div className={styles.cta}>
        <Button href="/gallery" variant="outline">
          View the full gallery
        </Button>
      </div>
    </section>
  );
}

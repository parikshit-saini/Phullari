'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Photo from '@/components/ui/Photo';
import styles from './PageHero.module.scss';

const ease = [0.22, 1, 0.36, 1];

/** Cinematic header for inner pages: photo, breadcrumb, label, split heading, intro. */
export default function PageHero({ image, label, lead, accent, intro, size = 'default' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '20%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className={`${styles.hero} ${styles[size]}`} aria-labelledby="page-title">
      <motion.div
        className={styles.media}
        style={{ y }}
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <Photo image={image} priority sizes="100vw" />
      </motion.div>
      <div className={styles.overlay} aria-hidden="true" />

      <motion.div className={styles.content} style={{ opacity: fade }}>
        <motion.nav
          aria-label="Breadcrumb"
          className={styles.crumbs}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{label}</span>
        </motion.nav>

        <h1 id="page-title" className={styles.title}>
          <span className={styles.mask}>
            <motion.span initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.4, ease }}>
              {lead}
            </motion.span>
          </span>{' '}
          <span className={styles.mask}>
            <motion.em initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.55, ease }}>
              {accent}
            </motion.em>
          </span>
        </h1>

        {intro && (
          <motion.p
            className={styles.intro}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
          >
            {intro}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { moment } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import styles from './Moment.module.scss';

export default function Moment() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%']);
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [1.15, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.45, 0.8, 0.95], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.2, 0.5], reduce ? [0, 0] : [60, 0]);

  return (
    <section ref={ref} id="moment" className={styles.section} aria-label="The Phullari experience">
      <motion.div className={styles.media} style={{ y, scale }}>
        <Photo image={images.moment} sizes="100vw" />
      </motion.div>
      <div className={styles.overlay} aria-hidden="true" />
      <motion.blockquote className={styles.quote} style={{ opacity: reduce ? 1 : textOpacity, y: textY }}>
        <p>
          {moment.lead} <em>{moment.accent}</em>
        </p>
        <footer>{moment.sub}</footer>
      </motion.blockquote>
    </section>
  );
}

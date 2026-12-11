'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ctaBand } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import Button from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import styles from './CtaBand.module.scss';

/** Full-width photographic call-to-action that closes most pages. */
export default function CtaBand({ image = images.ctaBand }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%']);

  return (
    <section ref={ref} className={styles.band} aria-labelledby="cta-title">
      <motion.div className={styles.media} style={{ y }}>
        <Photo image={image} sizes="100vw" />
      </motion.div>
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.inner}>
        <Reveal>
          <h2 id="cta-title" className={styles.title}>
            {ctaBand.lead} <em>{ctaBand.accent}</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={styles.text}>{ctaBand.text}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <Button href={ctaBand.cta.href} variant="light">
            {ctaBand.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

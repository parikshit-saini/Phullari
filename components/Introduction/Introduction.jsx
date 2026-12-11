'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { intro, facts } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import Button from '@/components/ui/Button';
import { Reveal, RevealGroup, itemVariants } from '@/components/ui/Reveal';
import styles from './Introduction.module.scss';

export default function Introduction({ showFacts = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smallY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);

  return (
    <section ref={ref} id="welcome" className={styles.section} aria-labelledby="welcome-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <Reveal>
            <span className={styles.label}>{intro.label}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="welcome-title" className={styles.heading}>
              {intro.headingLead} <em>{intro.headingAccent}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">{intro.body}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className={styles.note}>{intro.note}</p>
          </Reveal>
          <Reveal delay={0.32}>
            <Button href={intro.link.href} variant="outline">
              {intro.link.label}
            </Button>
          </Reveal>
        </div>

        <div className={styles.visual}>
          <motion.div
            className={styles.main}
            initial={reduce ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-10%' }}
          >
            <motion.div
              className={styles.mask}
              variants={{
                hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 },
                show: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
              }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
            >
              <Photo image={images.introMain} sizes="(min-width: 1024px) 45vw, 90vw" />
            </motion.div>
          </motion.div>
          <motion.div className={styles.small} style={{ y: smallY }}>
            <Photo image={images.introSecondary} sizes="(min-width: 1024px) 18vw, 40vw" />
          </motion.div>
          <div className={styles.stamp} aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#circle">KANATAL · UTTARAKHAND · HIMALAYAS · </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>

      {showFacts && (
      <RevealGroup as="ul" className={styles.facts} id="facts" aria-label="Phullari at a glance">
        {facts.map((f) => (
          <motion.li key={f.label} variants={itemVariants}>
            <strong>{f.value}</strong>
            <span>{f.label}</span>
          </motion.li>
        ))}
      </RevealGroup>
      )}
    </section>
  );
}

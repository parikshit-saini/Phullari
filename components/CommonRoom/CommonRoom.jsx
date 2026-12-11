'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Clapperboard, Dices, Sofa } from 'lucide-react';
import { commonRoom } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, itemVariants } from '@/components/ui/Reveal';
import styles from './CommonRoom.module.scss';

const icons = { BookOpen, Clapperboard, Dices, Sofa };

export default function CommonRoom() {
  const reduce = useReducedMotion();
  return (
    <section id="common-room" className={styles.section} aria-labelledby="common-title">
      <motion.div
        className={styles.media}
        initial={reduce ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-15%' }}
      >
        <motion.div
          className={styles.mask}
          variants={{
            hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
            show: { clipPath: 'inset(0% 0% 0% 0%)' },
          }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        >
          <Photo image={images.commonRoom} sizes="(min-width: 1024px) 50vw, 100vw" />
        </motion.div>
      </motion.div>

      <div className={styles.panel}>
        <SectionHeading
          id="common-title"
          label={commonRoom.label}
          lead={commonRoom.headingLead}
          accent={commonRoom.headingAccent}
          intro={commonRoom.body}
        />
        <RevealGroup as="ul" className={styles.features}>
          {commonRoom.features.map((f) => {
            const Icon = icons[f.icon];
            return (
              <motion.li key={f.title} variants={itemVariants}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </motion.li>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

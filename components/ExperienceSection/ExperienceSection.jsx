'use client';

import { motion } from 'framer-motion';
import { experiences, experiencesMore } from '@/data/websiteContent';
import Button from '@/components/ui/Button';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, itemVariants } from '@/components/ui/Reveal';
import styles from './ExperienceSection.module.scss';

const areas = ['farm', 'lawn', 'badm', 'seat', 'view', 'trek'];

export default function ExperienceSection({ preview = false }) {
  return (
    <section id="experiences" className={styles.section} aria-labelledby="exp-title">
      <div className={styles.inner}>
        <SectionHeading
          id="exp-title"
          tone="light"
          label={experiences.label}
          lead={experiences.headingLead}
          accent={experiences.headingAccent}
          intro={experiences.intro}
        />

        <RevealGroup as="ul" className={styles.grid}>
          {experiences.items.map((item, i) => (
            <motion.li key={item.title} className={styles.tile} style={{ gridArea: areas[i] }} variants={itemVariants}>
              <Photo image={images[item.imageKey]} sizes="(min-width: 1024px) 40vw, 92vw" />
              <div className={styles.caption}>
                <span className={styles.num}>0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.li>
          ))}
        </RevealGroup>

        {preview && (
          <div className={styles.more}>
            <Button href={experiencesMore.href} variant="light">
              {experiencesMore.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

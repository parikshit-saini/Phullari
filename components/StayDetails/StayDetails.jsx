'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bath, Footprints } from 'lucide-react';
import { stay } from '@/data/websiteContent';
import { stayDetails } from '@/data/images';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { RevealGroup, itemVariants } from '@/components/ui/Reveal';
import styles from './StayDetails.module.scss';

const icons = { Bath, Footprints };

/** Stay page: "Good to know" practicalities + a strip of property photos. */
export default function StayDetails() {
  return (
    <>
      <section id="good-to-know" className={styles.know} aria-labelledby="know-title">
        <div className={styles.knowInner}>
          <div className={styles.knowHead}>
            <span className={styles.label}>Before you book</span>
            <h2 id="know-title">
              Good <em>to know.</em>
            </h2>
          </div>
          <RevealGroup as="ul" className={styles.knowList}>
            {stay.goodToKnow.map((item) => {
              const Icon = icons[item.icon];
              return (
                <motion.li key={item.title} variants={itemVariants}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.link && (
                    <Link href={item.link.href} className={styles.more}>
                      {item.link.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                </motion.li>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section className={styles.strip} aria-labelledby="around-title">
        <div className={styles.stripHead}>
          <SectionHeading id="around-title" label={stay.detailsLabel} lead={stay.detailsLead} accent={stay.detailsAccent} />
        </div>
        <RevealGroup as="ul" className={styles.grid}>
          {stayDetails.map((img, i) => (
            <motion.li key={img.src} variants={itemVariants} className={styles.tile} data-i={i}>
              <Photo image={img} sizes="(min-width: 1024px) 25vw, 50vw" />
              <span>{img.caption}</span>
            </motion.li>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}

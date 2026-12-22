'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { stay } from '@/data/websiteContent';
import { roomPhotos } from '@/data/images';
import RoomSlides from './RoomSlides';
import AirbnbIcon from './AirbnbIcon';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import styles from './StaySection.module.scss';

/**
 * Overlapping accommodation cards.
 * `preview` (home page) adds a link to the full Stay page.
 */
export default function StaySection({ preview = false, headingAs = 'h2' }) {
  const reduce = useReducedMotion();

  return (
    <section id="stay" className={styles.section} aria-labelledby="stay-title">
      <div className={styles.head}>
        <SectionHeading
          as={headingAs}
          id="stay-title"
          label={stay.label}
          lead={stay.headingLead}
          accent={stay.headingAccent}
          intro={stay.intro}
        />
      </div>

      <div className={styles.cards}>
        {stay.options.map((opt, i) => (
          <motion.article
            key={opt.id}
            id={opt.id}
            className={styles.card}
            data-index={i}
            initial={reduce ? false : { opacity: 0, y: 80, rotate: i === 0 ? -2 : 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-12%' }}
            transition={{ duration: 1.1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-labelledby={`${opt.id}-title`}
          >
            <div className={styles.media}>
              <RoomSlides photos={roomPhotos[opt.id]} name={opt.name} sizes="(min-width: 1024px) 50vw, 92vw" />
              <span className={styles.badge}>{opt.eyebrow}</span>
            </div>

            <div className={styles.body}>
              <p className={styles.tagline}>{opt.tagline}</p>
              <h3 id={`${opt.id}-title`}>{opt.name}</h3>
              <p className={styles.desc}>{opt.description}</p>
              <ul className={styles.details}>
                {opt.details.map((d) => (
                  <li key={d}>
                    <Check size={14} strokeWidth={2} aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className={styles.actions}>
                <Button href={`/contact?stay=${encodeURIComponent(opt.preference)}`} variant="outline">
                  {opt.cta}
                </Button>
                {opt.airbnb && (
                  <a href={opt.airbnb} target="_blank" rel="noopener noreferrer" className={styles.airbnb}>
                    <AirbnbIcon />
                    View on Airbnb
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className={styles.footer}>
        <Reveal className={styles.notice} role="note">
          <span className={styles.noticeIcon} aria-hidden="true">
            <Info size={18} strokeWidth={1.75} />
          </span>
          <p>
            <strong>{stay.notice.title}:</strong> {stay.notice.body}
          </p>
        </Reveal>
        {preview && (
          <Reveal delay={0.1}>
            <Button href={stay.moreLink.href} variant="dark">
              {stay.moreLink.label}
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}

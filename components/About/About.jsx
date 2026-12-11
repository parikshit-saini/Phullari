import { about } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import { Reveal } from '@/components/ui/Reveal';
import styles from './About.module.scss';

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        <Reveal className={styles.media}>
          <Photo image={images.about} sizes="(min-width: 1024px) 40vw, 90vw" tint />
          <ul className={styles.values}>
            {about.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </Reveal>

        <div className={styles.copy}>
          <Reveal>
            <span className={styles.label}>{about.label}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="about-title" className={styles.heading}>
              {about.headingLead} <em>{about.headingAccent}</em>
            </h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.16 + i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

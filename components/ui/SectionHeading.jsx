import { Reveal } from './Reveal';
import styles from './SectionHeading.module.scss';

export default function SectionHeading({ label, lead, accent, intro, align = 'left', tone = 'dark', as = 'h2', id }) {
  const H = as;
  return (
    <div className={[styles.wrap, styles[align], styles[tone]].join(' ')}>
      {label && (
        <Reveal>
          <span className={styles.label}>{label}</span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <H className={styles.heading} id={id}>
          {lead} <em>{accent}</em>
        </H>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className={styles.intro}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

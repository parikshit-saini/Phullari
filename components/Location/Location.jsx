import { Car, Footprints, MapPin, Plane, TrainFront } from 'lucide-react';
import { location } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import styles from './Location.module.scss';

const icons = { Car, TrainFront, Plane };

export default function Location() {
  return (
    <section id="location" className={styles.section} aria-labelledby="location-title">
      <div className={styles.inner}>
        <div className={styles.top}>
          <SectionHeading
            id="location-title"
            label={location.label}
            lead={location.headingLead}
            accent={location.headingAccent}
            intro={location.intro}
          />
        </div>

        <div className={styles.grid}>
          <Reveal className={styles.map}>
            {location.mapEmbedSrc ? (
              <iframe
                src={location.mapEmbedSrc}
                title="Map showing Phullari Homestay in Kanatal"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className={styles.mapPlaceholder}>
                <Photo image={images.location} sizes="(min-width: 1024px) 55vw, 100vw" />
                <div className={styles.mapCard}>
                  <span className={styles.pin} aria-hidden="true">
                    <MapPin size={18} strokeWidth={1.75} />
                  </span>
                  <div>
                    <strong>Kanatal, Uttarakhand</strong>
                    <span>Interactive map coming soon. We share exact directions on booking.</span>
                  </div>
                </div>
              </div>
            )}
          </Reveal>

          <div className={styles.routes}>
            {location.routes.map((r, i) => {
              const Icon = icons[r.icon];
              return (
                <Reveal key={r.title} delay={i * 0.08} className={styles.route}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className={styles.access} id="arriving" role="note" aria-labelledby="access-title">
          <div className={styles.accessHead}>
            <span className={styles.accessIcon} aria-hidden="true">
              <Footprints size={22} strokeWidth={1.5} />
            </span>
            <h3 id="access-title">{location.access.title}</h3>
          </div>
          <ol className={styles.steps}>
            {location.access.steps.map((s, i) => (
              <li key={s}>
                <span>{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className={styles.accessBody}>{location.access.body}</p>
          <p className={styles.accessHelp}>{location.access.help}</p>
        </Reveal>
      </div>
    </section>
  );
}

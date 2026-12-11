'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { hero } from '@/data/websiteContent';
import { heroSlides } from '@/data/images';
import Photo from '@/components/ui/Photo';
import Button from '@/components/ui/Button';
import styles from './Hero.module.scss';

const slides = hero.slides.map((s, i) => ({
  ...s,
  bg: heroSlides[i].bg,
  card: { ...heroSlides[i].card, ...s.card },
}));
const COUNT = slides.length;
const mod = (n) => ((n % COUNT) + COUNT) % COUNT;
const ease = [0.65, 0, 0.35, 1];

/**
 * Text "changers": the outgoing block slides out and the incoming one slides in.
 * Going forward, text moves up; going backward, it moves down.
 */
const textVariants = {
  enter: (dir) => ({ y: dir > 0 ? '115%' : '-115%' }),
  center: { y: '0%' },
  exit: (dir) => ({ y: dir > 0 ? '-115%' : '115%' }),
};

function Changer({ id, dir, speed = 0.8, delay = 0, className = '', children, reduce }) {
  // An invisible copy of the current content sets the height; the wrapper animates to it
  // (like the original --h variable), so blocks below glide instead of jumping.
  const ghostRef = useRef(null);
  const [height, setHeight] = useState(null);

  const heightRef = useRef(null);

  useEffect(() => {
    const el = ghostRef.current;
    if (!el) return;
    let timer;
    const ro = new ResizeObserver(() => {
      const next = el.offsetHeight;
      const apply = () => {
        heightRef.current = next;
        setHeight(next);
      };
      clearTimeout(timer);
      // Grow immediately; shrink only once the outgoing block has left, so it never spills over.
      if (heightRef.current !== null && next < heightRef.current) timer = setTimeout(apply, (speed + delay) * 1000);
      else apply();
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [speed, delay]);

  return (
    <div className={`${styles.changer} ${className}`} style={height !== null ? { height } : undefined}>
      <div ref={ghostRef} className={styles.ghost} aria-hidden="true" inert>
        {children}
      </div>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={id}
          className={styles.changerItem}
          custom={dir}
          variants={reduce ? undefined : textVariants}
          initial={reduce ? { opacity: 0 } : 'enter'}
          animate={reduce ? { opacity: 1 } : 'center'}
          exit={reduce ? { opacity: 0 } : 'exit'}
          transition={{ duration: reduce ? 0.2 : speed, delay: reduce ? 0 : delay, ease }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  // `pos` grows without bound so the card track loops forever; the slide index is pos mod COUNT.
  const [pos, setPos] = useState(0);
  const [dir, setDir] = useState(1);
  const [prevIndex, setPrevIndex] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const touchX = useRef(null);

  const index = mod(pos);
  const slide = slides[index];
  const paused = hovered || hidden || userPaused;

  const go = useCallback(
    (delta) => {
      if (!delta) return;
      setPrevIndex(mod(pos));
      setDir(delta > 0 ? 1 : -1);
      setPos((p) => p + delta);
    },
    [pos]
  );

  const goTo = (target) => {
    let delta = target - index; // shortest way round the loop
    if (delta > COUNT / 2) delta -= COUNT;
    if (delta < -COUNT / 2) delta += COUNT;
    go(delta);
  };

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  // Autoplay restarts after every change and pauses on hover, a hidden tab or the pause button.
  // It is off for visitors who prefer reduced motion.
  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => go(1), hero.autoplayMs);
    return () => clearTimeout(t);
  }, [pos, paused, reduce, go]);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Cards around the current position: one behind (fading out to the left), five ahead.
  const cards = [];
  for (let k = pos - 1; k <= pos + 5; k++) cards.push(k);

  return (
    <section
      id="top"
      className={styles.hero}
      data-loaded={loaded}
      aria-roledescription="carousel"
      aria-label="Phullari through the seasons"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <h1 className="sr-only">{hero.srTitle}</h1>

      {/* ── Backgrounds: all stay mounted; CSS handles the zoom-crossfade ── */}
      <div className={styles.backgrounds} aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={i}
            className={styles.bg}
            data-state={i === index ? (dir > 0 ? 'forward' : 'backward') : i === prevIndex ? 'prev' : 'idle'}
          >
            <Photo image={s.bg} priority={i === 0} sizes="100vw" />
          </div>
        ))}
      </div>
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.inner}>
        {/* ── Text ───────────────────────────────────────────── */}
        <div
          className={styles.content}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${COUNT}: ${slide.card.title}`}
          aria-live={paused || reduce ? 'polite' : 'off'}
        >
          <Changer id={`l${pos}`} dir={dir} speed={0.5} reduce={reduce}>
            <span className={styles.label}>{slide.label}</span>
          </Changer>

          <Changer id={`t${pos}`} dir={dir} speed={0.8} delay={0.05} reduce={reduce}>
            <p className={styles.title}>
              {slide.lead} <em>{slide.accent}</em>
            </p>
          </Changer>

          <Changer id={`p${pos}`} dir={dir} speed={0.6} delay={0.12} reduce={reduce}>
            <p className={styles.text}>{slide.text}</p>
          </Changer>

          <Changer id={`c${pos}`} dir={dir} speed={0.6} delay={0.18} reduce={reduce} className={styles.pad}>
            <div className={styles.ctas}>
              <Button href={slide.primary.href} variant="light">
                {slide.primary.label}
              </Button>
              <Button href={slide.secondary.href} variant="ghost">
                {slide.secondary.label}
              </Button>
            </div>
          </Changer>
        </div>

        {/* ── Numbered dot bar ───────────────────────────────── */}
        <div className={styles.bar} role="tablist" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.card.title}`}
              className={styles.dot}
              onClick={() => goTo(i)}
            >
              <span>{i + 1}</span>
            </button>
          ))}
        </div>

        {/* ── Side card carousel ─────────────────────────────── */}
        <div className={styles.side} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div className={styles.track}>
            {cards.map((k) => {
              const s = slides[mod(k)];
              const offset = k - pos;
              const visible = offset >= 0 && offset <= 3;
              return (
                <button
                  key={k}
                  type="button"
                  className={styles.card}
                  data-active={offset === 0}
                  data-gone={offset < 0}
                  style={{ '--i': offset }}
                  onClick={() => offset > 0 && go(offset)}
                  tabIndex={visible && offset > 0 ? 0 : -1}
                  aria-hidden={!visible}
                  aria-label={offset === 0 ? `Showing: ${s.card.title}` : `Show ${s.card.title}`}
                >
                  <Photo image={s.card} sizes="(min-width: 1024px) 240px, (min-width: 768px) 160px, 90px" />
                  <span className={styles.cite}>
                    <strong>{s.card.title}</strong>
                    <small>{s.card.sub}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.controls}>
            <button className={styles.arrow} onClick={() => go(-1)} aria-label="Previous slide">
              <ArrowLeft size={18} strokeWidth={1.6} />
            </button>
            <button className={styles.arrow} onClick={() => go(1)} aria-label="Next slide">
              <ArrowRight size={18} strokeWidth={1.6} />
            </button>
            <span className={styles.counter} aria-hidden="true">
              <strong>{String(index + 1).padStart(2, '0')}</strong> / {String(COUNT).padStart(2, '0')}
            </span>
            {!reduce && (
              <button
                className={styles.arrow}
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {userPaused ? <Play size={14} strokeWidth={1.8} /> : <Pause size={14} strokeWidth={1.8} />}
              </button>
            )}
          </div>

          {!reduce && (
            <span className={styles.progress} aria-hidden="true">
              <span key={`${pos}-${paused}`} style={{ animationDuration: `${hero.autoplayMs}ms` }} data-paused={paused} />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

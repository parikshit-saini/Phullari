'use client';

import Image, { getImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './Photo.module.scss';

/**
 * next/image wrapper used for every photo on the site.
 *  - always `fill` inside a positioned frame (the parent sets the size)
 *  - honours `image.position` (object-position) for considered crops
 *  - art direction: if `image.mobile` exists, phones get that (portrait) file
 *  - fades in on load; soft gradient fallback if a file is ever missing
 */
export default function Photo({ image, sizes = '100vw', priority = false, className = '', tint = false }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);

  // Images can finish loading before React hydrates (e.g. priority images), in which case
  // onLoad never fires, so check once on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);
  const frameCls = [styles.frame, tint && styles.tint, className].filter(Boolean).join(' ');
  const handlers = { onLoad: () => setLoaded(true), onError: () => setFailed(true) };

  let media;
  if (failed) {
    media = <div className={styles.fallback} role="img" aria-label={image.alt} />;
  } else if (image.mobile) {
    const common = { alt: image.alt, fill: true, sizes, priority };
    const { props: desktop } = getImageProps({ ...common, src: image.src });
    const { props: mobile } = getImageProps({ ...common, src: image.mobile.src });
    media = (
      <picture>
        <source media="(max-width: 767px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
        <img
          ref={imgRef}
          {...desktop}
          className={styles.img}
          style={{ ...desktop.style, '--pos': image.position, '--pos-mobile': image.mobile.position }}
          {...handlers}
        />
      </picture>
    );
  } else {
    media = (
      <Image
        ref={imgRef}
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={styles.img}
        style={{ objectPosition: image.position || '50% 50%' }}
        {...handlers}
      />
    );
  }

  return (
    <div className={frameCls} data-loaded={loaded || failed}>
      {media}
    </div>
  );
}

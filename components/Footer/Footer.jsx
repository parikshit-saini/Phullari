import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { contact, footer, site } from '@/data/websiteContent';
import { brandLogo } from '@/data/images';
import styles from './Footer.module.scss';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label={`${site.name}, home`}>
            <img src={brandLogo.lightSrc} width={brandLogo.width} height={brandLogo.height} alt="" />
            <span className={styles.reg} aria-hidden="true">®</span>
          </Link>
          <p className={styles.tagline}>{site.tagline}</p>
          <p className={styles.desc}>{footer.description}</p>
        </div>

        <div className={styles.cols}>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2>Contact</h2>
            <address>
              {contact.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
          </div>
        </div>
      </div>

      <div className={styles.big} aria-hidden="true">
        Phullari
      </div>

      <div className={styles.bottom}>
        <p>
          © {year} {site.legalName}. All rights reserved.
        </p>
        <ul className={styles.social}>
          {contact.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${site.shortName} on ${s.label} (opens in a new tab)`}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className={styles.top} aria-label="Back to top">
          <ArrowUp size={18} strokeWidth={1.6} />
        </a>
      </div>
    </footer>
  );
}

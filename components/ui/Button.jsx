import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './Button.module.scss';

/**
 * variant: 'light' | 'dark' | 'ghost' | 'outline'
 * Renders <a> when href is set, otherwise <button>.
 */
export default function Button({ href, variant = 'dark', icon = true, children, className = '', ...rest }) {
  const cls = [styles.btn, styles[variant], className].join(' ');
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={1.75} />
        </span>
      )}
    </>
  );

  if (href && href.startsWith('/')) {
    return (
      <Link href={href} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} type="button" {...rest}>
      {content}
    </button>
  );
}

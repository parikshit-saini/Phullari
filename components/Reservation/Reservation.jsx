'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { contact, reservation, site } from '@/data/websiteContent';
import { images } from '@/data/images';
import Photo from '@/components/ui/Photo';
import { Reveal } from '@/components/ui/Reveal';
import styles from './Reservation.module.scss';

const initial = { name: '', phone: '', checkIn: '', checkOut: '', guests: '2', preference: 'Not sure yet', message: '' };

function buildMessage(f) {
  return [
    `Hello ${site.shortName}! I'd like to enquire about a stay.`,
    '',
    `Name: ${f.name}`,
    f.phone && `Phone: ${f.phone}`,
    `Dates: ${f.checkIn || 'flexible'} to ${f.checkOut || 'flexible'}`,
    `Guests: ${f.guests}`,
    `Preference: ${f.preference}`,
    f.message && `\n${f.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export default function Reservation() {
  const [form, setForm] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  // Stay cards link here as /contact?stay=Mud%20Rooms to pre-select a preference.
  useEffect(() => {
    const pref = new URLSearchParams(window.location.search).get('stay');
    if (pref && reservation.preferences.includes(pref)) setForm((f) => ({ ...f, preference: pref }));
  }, []);

  const update = (e) => {
    setReady(false);
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please tell us your name.');
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn)
      return setError('Check-out should be after check-in.');
    setError('');
    setReady(true);
  };

  const text = encodeURIComponent(buildMessage(form));
  const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${text}`;
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent('Stay enquiry: ' + form.name)}&body=${text}`;
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="enquiry" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.bg} aria-hidden="true">
        <Photo image={images.reservation} sizes="100vw" />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <Reveal>
            <span className={styles.label}>{reservation.label}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="contact-title" className={styles.heading}>
              {reservation.headingLead} <em>{reservation.headingAccent}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className={styles.body}>{reservation.body}</p>
          </Reveal>

          <Reveal delay={0.24} as="ul" className={styles.contacts}>
            <li>
              <a href={contact.phoneHref}>
                <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
                <span><small>Call</small>{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
                <span><small>WhatsApp</small>{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>
                <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
                <span><small>Email</small>{contact.email}</span>
              </a>
            </li>
          </Reveal>
          {contact.isPlaceholder && <p className={styles.placeholder}>Contact details shown are placeholders.</p>}
        </div>

        <Reveal delay={0.1} className={styles.formWrap}>
          <form className={styles.form} onSubmit={submit} noValidate>
            <h3>Stay enquiry</h3>

            <div className={styles.row}>
              <label>
                <span>Full name *</span>
                <input name="name" value={form.name} onChange={update} autoComplete="name" required />
              </label>
              <label>
                <span>Phone / WhatsApp</span>
                <input name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" />
              </label>
            </div>

            <div className={styles.row}>
              <label>
                <span>Check-in</span>
                <input name="checkIn" type="date" min={today} value={form.checkIn} onChange={update} />
              </label>
              <label>
                <span>Check-out</span>
                <input name="checkOut" type="date" min={form.checkIn || today} value={form.checkOut} onChange={update} />
              </label>
            </div>

            <div className={styles.row}>
              <label>
                <span>Guests</span>
                <input name="guests" type="number" min="1" max="30" value={form.guests} onChange={update} />
              </label>
              <label>
                <span>Stay preference</span>
                <select name="preference" value={form.preference} onChange={update}>
                  {reservation.preferences.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              <span>Message</span>
              <textarea name="message" rows={3} value={form.message} onChange={update} placeholder="Anything we should know? E.g. travelling with elders or young children." />
            </label>

            {error && <p className={styles.error} role="alert">{error}</p>}

            <AnimatePresence mode="wait" initial={false}>
              {!ready ? (
                <motion.button
                  key="submit"
                  type="submit"
                  className={styles.submit}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  Prepare my enquiry <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                </motion.button>
              ) : (
                <motion.div
                  key="send"
                  className={styles.send}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  aria-live="polite"
                >
                  <p>Your enquiry is ready. How would you like to send it?</p>
                  <div>
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.wa}>
                      <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" /> WhatsApp
                    </a>
                    <a href={mailHref} className={styles.mail}>
                      <Mail size={17} strokeWidth={1.75} aria-hidden="true" /> Email
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

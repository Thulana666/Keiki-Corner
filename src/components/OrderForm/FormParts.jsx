'use client';

import { useSyncExternalStore } from 'react';
import { Minus, Plus } from 'lucide-react';
import business from '@/data/business';
import styles from './OrderForm.module.css';

const noSubscribe = () => () => {};

const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/** Today's date as yyyy-mm-dd in the visitor's time zone ('' on the server). */
export const useToday = () => useSyncExternalStore(noSubscribe, todayISO, () => '');

/** This page's address, added to order messages so the bakery sees which cake ('' on the server). */
export const usePageUrl = () =>
  useSyncExternalStore(
    noSubscribe,
    () => `${window.location.origin}${window.location.pathname}`,
    () => '',
  );

/** Returns an error string for a required future date, or null. */
export function validateDate(value, today) {
  if (!value) return 'Choose the date you need it.';
  if (today && value < today) return 'Choose today or a later date.';
  return null;
}

/** Open WhatsApp in a new tab; if the browser blocks it, go there in this tab. */
export function openWhatsApp(href) {
  const win = window.open(href, '_blank');
  if (win) win.opener = null;
  else window.location.href = href;
}

/** Move focus to the first field with an error. */
export function focusFirstError(form) {
  form?.querySelector('[aria-invalid="true"]')?.focus();
}

/**
 * A labelled field. `children` is a function that receives the props the
 * control needs (id, aria-describedby, aria-invalid).
 */
export function Field({ id, label, optional = false, hint, error, full = false, children }) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`field ${full ? styles.full : ''}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="optional">(optional)</span>}
      </label>
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined })}
      {hint && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Number input with − and + buttons. */
export function Stepper({ id, value, onChange, min = 1, max = 99, describedBy, invalid, label }) {
  const set = (n) => onChange(Math.min(max, Math.max(min, n)));
  return (
    <div className={styles.stepper}>
      <button
        type="button"
        className={styles.stepBtn}
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label={`Fewer ${label}`}
      >
        <Minus aria-hidden="true" />
      </button>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        className={`input ${styles.stepInput}`}
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          onChange(Number.isNaN(n) ? '' : n);
        }}
        onBlur={() => set(Number(value) || min)}
        aria-describedby={describedBy}
        aria-invalid={invalid}
      />
      <button
        type="button"
        className={styles.stepBtn}
        onClick={() => set(Number(value || 0) + 1)}
        disabled={value >= max}
        aria-label={`More ${label}`}
      >
        <Plus aria-hidden="true" />
      </button>
    </div>
  );
}

/** Flavour choices for cakes: "not sure yet", the bakery's cake types, then "something else". */
export const FLAVOUR_NOT_SURE = 'Not sure yet';
export const FLAVOUR_OTHER = 'Something else (I’ll describe it)';
export const cakeFlavourOptions = () => [FLAVOUR_NOT_SURE, ...business.cakeTypes, FLAVOUR_OTHER];

/**
 * Pickup or delivery. Pickup is the usual way; delivery to some nearby
 * places is on request, so it asks for the area.
 */
export function CollectionField({ idPrefix, value, onChange, area, onAreaChange }) {
  const options = [
    {
      id: 'pickup',
      title: 'Pickup',
      text: `From our home bakery in Waragoda, ${business.location.area}`,
    },
    {
      id: 'delivery',
      title: 'Delivery',
      text: 'To some nearby places, on request',
    },
  ];
  return (
    <fieldset className={`${styles.full} ${styles.collection}`}>
      <legend className="field-label">Pickup or delivery</legend>
      <div className={styles.collectionOptions}>
        {options.map((o) => (
          <label key={o.id} className={styles.option}>
            <input
              type="radio"
              name={`${idPrefix}-collection`}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
            />
            <span className={styles.optionText}>
              <span className={styles.optionTitle}>{o.title}</span>
              <span className={styles.optionNote}>{o.text}</span>
            </span>
          </label>
        ))}
      </div>
      {value === 'delivery' && (
        <div className="field">
          <label htmlFor={`${idPrefix}-area`} className="field-label">
            Delivery area or address
          </label>
          <input
            id={`${idPrefix}-area`}
            className="input"
            value={area}
            onChange={(e) => onAreaChange(e.target.value)}
            placeholder="e.g. Kiribathgoda"
            autoComplete="street-address"
            aria-describedby={`${idPrefix}-area-hint`}
          />
          <p id={`${idPrefix}-area-hint`} className="field-hint">
            We’ll confirm on WhatsApp whether we can deliver there.
          </p>
        </div>
      )}
    </fieldset>
  );
}

/** The WhatsApp message as it will be sent, styled like an order ticket. */
export function MessagePreview({ message }) {
  return (
    <details className={styles.preview}>
      <summary className={styles.previewSummary}>Preview your WhatsApp message</summary>
      <div className={styles.ticket}>
        <p className={styles.ticketHead}>
          <span>{business.name}</span>
          <span>Order note</span>
        </p>
        <pre className={styles.ticketBody}>{message}</pre>
      </div>
    </details>
  );
}

/** Shown after the form opens WhatsApp. */
export function SentNote({ href }) {
  return (
    <div className={styles.sent} role="status">
      <p className={styles.sentTitle}>WhatsApp should now be open with your message.</p>
      <p>
        Press send in WhatsApp to share it with us. Your order is confirmed once Keiki Corner replies with availability
        and price.
      </p>
      <p>
        Didn’t open?{' '}
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
          Open WhatsApp
        </a>{' '}
        or call{' '}
        {business.contact.phones.map((p, i) => (
          <span key={p.tel}>
            {i > 0 && ' / '}
            <a href={`tel:${p.tel}`} className={styles.inlineLink}>
              {p.display}
            </a>
          </span>
        ))}
        .
      </p>
    </div>
  );
}

/** Small print under every order form. */
export function OrderSmallPrint() {
  return (
    <p className={styles.smallPrint}>
      This opens WhatsApp with your order typed out. Nothing is sent until you press send there. Prefer to talk? Call{' '}
      {business.contact.phones.map((p, i) => (
        <span key={p.tel}>
          {i > 0 && ' or '}
          <a href={`tel:${p.tel}`} className={styles.inlineLink}>
            {p.display}
          </a>
        </span>
      ))}
      .
    </p>
  );
}

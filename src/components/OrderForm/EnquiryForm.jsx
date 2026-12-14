'use client';

import { useMemo, useRef, useState } from 'react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { buildEnquiryMessage, whatsappLink } from '@/lib/whatsapp';
import { Field, MessagePreview, SentNote, focusFirstError, openWhatsApp } from './FormParts';
import styles from './OrderForm.module.css';

/** A general question, sent as a WhatsApp message. */
export default function EnquiryForm() {
  const [values, setValues] = useState({ message: '', name: '' });
  const [error, setError] = useState(null);
  const [sentHref, setSentHref] = useState(null);
  const formRef = useRef(null);

  const message = useMemo(
    () => buildEnquiryMessage({ message: values.message || '…', name: values.name }),
    [values],
  );

  const onSubmit = (e) => {
    e.preventDefault();
    if (!values.message.trim()) {
      setError('Write your question or message.');
      requestAnimationFrame(() => focusFirstError(formRef.current));
      return;
    }
    const href = whatsappLink(buildEnquiryMessage(values));
    setSentHref(href);
    openWhatsApp(href);
  };

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.grid}>
        <Field id="enquiry-message" label="Your message" full error={error}>
          {(a11y) => (
            <textarea
              {...a11y}
              className="textarea"
              rows={5}
              value={values.message}
              onChange={(e) => {
                setValues((v) => ({ ...v, message: e.target.value }));
                if (error) setError(null);
              }}
              placeholder="Ask about a cake, a date, sizes or anything else."
            />
          )}
        </Field>
        <Field id="enquiry-name" label="Your name" optional full>
          {(a11y) => (
            <input
              {...a11y}
              className="input"
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              autoComplete="name"
            />
          )}
        </Field>
      </div>
      <MessagePreview message={message} />
      <button type="submit" className={`btn btn-block ${styles.submit}`}>
        <WhatsAppIcon size={20} />
        Send on WhatsApp
      </button>
      {sentHref && <SentNote href={sentHref} />}
    </form>
  );
}

'use client';

import { useMemo, useRef, useState } from 'react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import products from '@/data/products';
import { buildCustomMessage, whatsappLink } from '@/lib/whatsapp';
import { useSeason } from '@/lib/season';
import {
  CollectionField,
  FLAVOUR_NOT_SURE,
  FLAVOUR_OTHER,
  cakeFlavourOptions,
  Field,
  MessagePreview,
  OrderSmallPrint,
  SentNote,
  focusFirstError,
  openWhatsApp,
  useToday,
  validateDate,
} from './FormParts';
import styles from './OrderForm.module.css';

// What the business makes (Instagram bio and the owner). A seasonal cake from
// src/data/products.js joins the list, after "Custom cake", while its season runs.
const ITEMS = [
  'Custom cake',
  'Cake with matching cupcakes',
  'Wedding cake',
  'Wedding cake structure',
  'Wedding cake pieces',
  'Bento cake',
  'Cupcakes',
  'Brownies',
  'Something else',
];
const FLAVOURS = cakeFlavourOptions();

/** Custom cake request: writes a WhatsApp message and opens WhatsApp. */
export default function CustomOrderForm() {
  const season = useSeason();
  const items = useMemo(() => {
    const seasonal = products.filter((p) => p.season && p.season === season?.id).map((p) => p.name);
    return [ITEMS[0], ...seasonal, ...ITEMS.slice(1)];
  }, [season]);
  const [values, setValues] = useState({
    item: ITEMS[0],
    other: '',
    occasion: '',
    date: '',
    size: '',
    flavour: FLAVOUR_NOT_SURE,
    theme: '',
    cakeMessage: '',
    instructions: '',
    hasPhotos: false,
    collection: 'pickup',
    deliveryArea: '',
    name: '',
  });
  const [errors, setErrors] = useState({});
  const [sentHref, setSentHref] = useState(null);
  const formRef = useRef(null);
  const today = useToday();

  const set = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const onInput = (key) => (e) => set(key, e.target.value);

  const message = useMemo(
    () =>
      buildCustomMessage({
        ...values,
        item: values.item === 'Something else' ? values.other.trim() || 'Something else (see details)' : values.item,
        flavour:
          values.flavour === FLAVOUR_NOT_SURE
            ? ''
            : values.flavour === FLAVOUR_OTHER
              ? 'Something else (see details)'
              : values.flavour,
      }),
    [values],
  );

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    const dateError = validateDate(values.date, today);
    if (dateError) next.date = dateError;
    if (!values.theme.trim() && !values.instructions.trim()) {
      next.theme = 'Tell us a little about the design: a theme, colours or an idea.';
    }
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => focusFirstError(formRef.current));
      return;
    }
    const href = whatsappLink(message);
    setSentHref(href);
    openWhatsApp(href);
  };

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.legendNo}>01</span> The basics
        </legend>
        <div className={styles.grid}>
          <Field id="custom-item" label="What would you like?">
            {(a11y) => (
              <select {...a11y} className="select" value={values.item} onChange={onInput('item')}>
                {items.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            )}
          </Field>
          {values.item === 'Something else' ? (
            <Field id="custom-other" label="Tell us what" hint="e.g. eggless cake, red velvet, cheesecake, eclairs">
              {(a11y) => (
                <input {...a11y} className="input" value={values.other} onChange={onInput('other')} autoComplete="off" />
              )}
            </Field>
          ) : (
            <Field id="custom-occasion" label="Occasion" optional>
              {(a11y) => (
                <input
                  {...a11y}
                  className="input"
                  value={values.occasion}
                  onChange={onInput('occasion')}
                  placeholder="e.g. 1st birthday, 25th anniversary"
                  autoComplete="off"
                />
              )}
            </Field>
          )}
          <Field id="custom-date" label="Date you need it" error={errors.date}>
            {(a11y) => (
              <input
                {...a11y}
                type="date"
                className="input"
                value={values.date}
                min={today || undefined}
                onChange={onInput('date')}
                required
              />
            )}
          </Field>
          <Field id="custom-size" label="Size or number of people" optional hint="Not sure? We’ll advise.">
            {(a11y) => (
              <input
                {...a11y}
                className="input"
                value={values.size}
                onChange={onInput('size')}
                placeholder="e.g. 2 kg, or about 40 people"
                autoComplete="off"
              />
            )}
          </Field>
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.legendNo}>02</span> The design
        </legend>
        <div className={styles.grid}>
          <Field id="custom-flavour" label="Cake flavour">
            {(a11y) => (
              <select {...a11y} className="select" value={values.flavour} onChange={onInput('flavour')}>
                {FLAVOURS.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            )}
          </Field>
          <Field id="custom-cake-message" label="Name, age or message on the cake" optional>
            {(a11y) => (
              <input
                {...a11y}
                className="input"
                value={values.cakeMessage}
                onChange={onInput('cakeMessage')}
                placeholder="e.g. Happy 1st Birthday Senuli"
                maxLength={80}
                autoComplete="off"
              />
            )}
          </Field>
          <Field
            id="custom-theme"
            label="Theme and colours"
            full
            error={errors.theme}
            hint={errors.theme ? undefined : 'Characters, hobbies, flowers, a favourite colour: anything we should build the cake around.'}
          >
            {(a11y) => (
              <textarea
                {...a11y}
                className="textarea"
                value={values.theme}
                onChange={onInput('theme')}
                placeholder="e.g. pastel rainbow with a teddy and butterflies"
                rows={3}
              />
            )}
          </Field>
          <Field id="custom-instructions" label="Anything else" optional full>
            {(a11y) => (
              <textarea
                {...a11y}
                className="textarea"
                value={values.instructions}
                onChange={onInput('instructions')}
                placeholder="Eggless, cupcakes to match, another flavour…"
                rows={3}
              />
            )}
          </Field>
          <div className={`${styles.full} ${styles.check}`}>
            <input
              id="custom-photos"
              type="checkbox"
              checked={values.hasPhotos}
              onChange={(e) => set('hasPhotos', e.target.checked)}
            />
            <label htmlFor="custom-photos">
              I have reference photos to send
              <span className="field-hint">You can attach them in the WhatsApp chat once it opens.</span>
            </label>
          </div>
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.legendNo}>03</span> Send it
        </legend>
        <div className={styles.grid}>
          <CollectionField
            idPrefix="custom"
            value={values.collection}
            onChange={(v) => set('collection', v)}
            area={values.deliveryArea}
            onAreaChange={(v) => set('deliveryArea', v)}
          />
          <Field id="custom-name" label="Your name" optional full>
            {(a11y) => (
              <input {...a11y} className="input" value={values.name} onChange={onInput('name')} autoComplete="name" />
            )}
          </Field>
        </div>
        <MessagePreview message={message} />
        <button type="submit" className={`btn btn-block ${styles.submit}`}>
          <WhatsAppIcon size={20} />
          Send request on WhatsApp
        </button>
        <OrderSmallPrint />
        {sentHref && <SentNote href={sentHref} />}
      </fieldset>
    </form>
  );
}

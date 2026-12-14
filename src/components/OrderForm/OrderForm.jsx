'use client';

import { useMemo, useRef, useState } from 'react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { buildOrderMessage, whatsappLink } from '@/lib/whatsapp';
import {
  CollectionField,
  FLAVOUR_NOT_SURE,
  FLAVOUR_OTHER,
  cakeFlavourOptions,
  Field,
  MessagePreview,
  OrderSmallPrint,
  SentNote,
  Stepper,
  focusFirstError,
  openWhatsApp,
  usePageUrl,
  useToday,
  validateDate,
} from './FormParts';
import styles from './OrderForm.module.css';

/** Wording that changes with what is being ordered. */
const KIND = {
  cake: {
    quantityLabel: 'Number of cakes',
    unit: 'cakes',
    max: 20,
    cakeMessage: true,
    flavourPlaceholder: 'e.g. ribbon or chocolate',
  },
  cupcakes: {
    quantityLabel: 'Number of cupcakes',
    unit: 'cupcakes',
    max: 300,
    cakeMessage: false,
    flavourPlaceholder: 'e.g. chocolate or vanilla',
  },
  pieces: {
    quantityLabel: 'Number of pieces',
    unit: 'pieces',
    max: 1000,
    cakeMessage: false,
    flavourPlaceholder: 'Tell us, or ask us what we suggest',
  },
  'treat-box': {
    quantityLabel: 'Number of boxes',
    unit: 'boxes',
    max: 50,
    cakeMessage: false,
    flavourPlaceholder: null,
  },
};

/**
 * Order form for one product. It never takes payment or personal data: it
 * writes a WhatsApp message in the business's format and opens WhatsApp.
 */
export default function OrderForm({ product }) {
  const kind = KIND[product.kind] ?? KIND.cake;
  const sizes = product.availableSizes;
  // A product's own flavour list wins; cakes otherwise offer the bakery's cake types.
  const flavours =
    product.availableFlavours?.length > 1
      ? product.availableFlavours
      : product.kind === 'cake'
        ? cakeFlavourOptions()
        : null;
  // Start on this page's cake type (e.g. "Ribbon cake") when it is one of the choices.
  const shownCake = product.details?.find((d) => d.label === 'Cake')?.value;
  const defaultFlavour = flavours?.includes(shownCake) ? shownCake : (flavours?.[0] ?? '');

  const [values, setValues] = useState({
    size: sizes?.[0] ?? '',
    flavour: defaultFlavour,
    quantity: 1,
    date: '',
    cakeMessage: '',
    instructions: '',
    collection: 'pickup',
    deliveryArea: '',
    name: '',
  });
  const [errors, setErrors] = useState({});
  const [sentHref, setSentHref] = useState(null);
  const formRef = useRef(null);
  const today = useToday();
  const pageUrl = usePageUrl();

  const set = (key) => (value) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const onInput = (key) => (e) => set(key)(e.target.value);

  const message = useMemo(
    () =>
      buildOrderMessage({
        product: product.name,
        ...values,
        flavour:
          values.flavour === FLAVOUR_NOT_SURE
            ? ''
            : values.flavour === FLAVOUR_OTHER
              ? 'Something else (see instructions)'
              : values.flavour,
        pageUrl,
      }),
    [product.name, values, pageUrl],
  );

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    const dateError = validateDate(values.date, today);
    if (dateError) next.date = dateError;
    if (!Number.isInteger(values.quantity) || values.quantity < 1) next.quantity = 'Enter how many you need.';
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
      <div className={styles.grid}>
        <Field
          id="order-size"
          label="Size"
          optional={!sizes}
          hint={sizes ? undefined : 'Not sure? Leave it blank and we’ll advise.'}
        >
          {(a11y) =>
            sizes ? (
              <select {...a11y} className="select" value={values.size} onChange={onInput('size')}>
                {sizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : (
              <input
                {...a11y}
                className="input"
                value={values.size}
                onChange={onInput('size')}
                placeholder="e.g. 1 kg, or serves 20"
                autoComplete="off"
              />
            )
          }
        </Field>

        {(flavours || kind.flavourPlaceholder) && (
          <Field id="order-flavour" label={product.kind === 'cake' ? 'Cake flavour' : 'Flavour'} optional={!flavours}>
            {(a11y) =>
              flavours ? (
                <select {...a11y} className="select" value={values.flavour} onChange={onInput('flavour')}>
                  {flavours.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              ) : (
                <input
                  {...a11y}
                  className="input"
                  value={values.flavour}
                  onChange={onInput('flavour')}
                  placeholder={kind.flavourPlaceholder}
                  autoComplete="off"
                />
              )
            }
          </Field>
        )}

        <Field id="order-quantity" label={kind.quantityLabel} error={errors.quantity}>
          {(a11y) => (
            <Stepper
              id={a11y.id}
              value={values.quantity}
              onChange={set('quantity')}
              max={kind.max}
              describedBy={a11y['aria-describedby']}
              invalid={a11y['aria-invalid']}
              label={kind.unit}
            />
          )}
        </Field>

        <Field id="order-date" label="Date you need it" error={errors.date}>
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

        {kind.cakeMessage && (
          <Field
            id="order-message"
            label="Message on the cake"
            optional
            full
            hint="Names and numbers are written or shaped by hand."
          >
            {(a11y) => (
              <input
                {...a11y}
                className="input"
                value={values.cakeMessage}
                onChange={onInput('cakeMessage')}
                placeholder="e.g. Happy 21st Birthday"
                maxLength={80}
                autoComplete="off"
              />
            )}
          </Field>
        )}

        <CollectionField
          idPrefix="order"
          value={values.collection}
          onChange={set('collection')}
          area={values.deliveryArea}
          onAreaChange={set('deliveryArea')}
        />

        <Field id="order-instructions" label="Colours, theme and other details" optional full>
          {(a11y) => (
            <textarea
              {...a11y}
              className="textarea"
              value={values.instructions}
              onChange={onInput('instructions')}
              placeholder="Colours, changes to the design, eggless, another flavour…"
              rows={4}
            />
          )}
        </Field>

        <Field id="order-name" label="Your name" optional full>
          {(a11y) => (
            <input
              {...a11y}
              className="input"
              value={values.name}
              onChange={onInput('name')}
              autoComplete="name"
            />
          )}
        </Field>
      </div>

      <MessagePreview message={message} />

      <button type="submit" className={`btn btn-block ${styles.submit}`}>
        <WhatsAppIcon size={20} />
        Send order on WhatsApp
      </button>
      <OrderSmallPrint />
      {sentHref && <SentNote href={sentHref} />}
    </form>
  );
}

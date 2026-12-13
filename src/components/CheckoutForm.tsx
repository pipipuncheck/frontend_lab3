import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CheckoutErrors, CheckoutFormValues } from '../domain/validation'
import {
  buildCustomer,
  hasCheckoutErrors,
  validateCheckout,
} from '../domain/validation'
import { useStore } from '../state/useStore'

const INITIAL_VALUES: CheckoutFormValues = {
  name: '',
  email: '',
  phone: '',
  deliveryMethod: 'pickup',
  city: '',
  address: '',
  comment: '',
}

export function CheckoutForm() {
  const navigate = useNavigate()
  const { placeOrder } = useStore()
  const [values, setValues] = useState<CheckoutFormValues>(INITIAL_VALUES)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const errors = validateCheckout(values)

  function updateField<K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K],
  ): void {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function visibleError(field: keyof CheckoutErrors): string | undefined {
    return submitted ? errors[field] : undefined
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    setSubmitted(true)

    if (hasCheckoutErrors(validateCheckout(values))) {
      return
    }

    const order = placeOrder(buildCustomer(values))

    if (order === null) {
      setSubmitError(
        'Не удалось оформить заказ. Проверьте корзину и попробуйте снова.',
      )
      return
    }

    navigate(`/order/${order.id}`)
  }

  return (
    <form className="checkout-form" noValidate onSubmit={handleSubmit}>
      <div className="checkout-form-header">
        <h2>Данные покупателя</h2>
        <p className="muted">
          Поля со звёздочкой обязательны. Ошибки появятся после отправки формы.
        </p>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="checkout-name">Имя *</label>
          <input
            id="checkout-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            aria-invalid={visibleError('name') !== undefined}
            aria-describedby={visibleError('name') ? 'checkout-name-error' : undefined}
            onChange={(event) => updateField('name', event.target.value)}
          />
          {visibleError('name') && (
            <p className="field-error" id="checkout-name-error">
              {visibleError('name')}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="checkout-email">Email *</label>
          <input
            id="checkout-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            aria-invalid={visibleError('email') !== undefined}
            aria-describedby={
              visibleError('email') ? 'checkout-email-error' : undefined
            }
            onChange={(event) => updateField('email', event.target.value)}
          />
          {visibleError('email') && (
            <p className="field-error" id="checkout-email-error">
              {visibleError('email')}
            </p>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="checkout-phone">Телефон *</label>
        <input
          id="checkout-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+7 916 123-45-67"
          required
          value={values.phone}
          aria-invalid={visibleError('phone') !== undefined}
          aria-describedby={visibleError('phone') ? 'checkout-phone-error' : undefined}
          onChange={(event) => updateField('phone', event.target.value)}
        />
        {visibleError('phone') && (
          <p className="field-error" id="checkout-phone-error">
            {visibleError('phone')}
          </p>
        )}
      </div>

      <fieldset className="form-fieldset">
        <legend>Способ получения *</legend>
        <div className="delivery-options">
          <label className="delivery-option">
            <input
              type="radio"
              name="deliveryMethod"
              value="pickup"
              checked={values.deliveryMethod === 'pickup'}
              onChange={() => updateField('deliveryMethod', 'pickup')}
            />
            <span>
              <strong>Самовывоз</strong>
              <span className="delivery-note">Забрать в магазине</span>
            </span>
          </label>

          <label className="delivery-option">
            <input
              type="radio"
              name="deliveryMethod"
              value="delivery"
              checked={values.deliveryMethod === 'delivery'}
              onChange={() => updateField('deliveryMethod', 'delivery')}
            />
            <span>
              <strong>Доставка</strong>
              <span className="delivery-note">Курьером по адресу</span>
            </span>
          </label>
        </div>
      </fieldset>

      {values.deliveryMethod === 'delivery' && (
        <div className="form-row delivery-fields">
          <div className="field">
            <label htmlFor="checkout-city">Город *</label>
            <input
              id="checkout-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              required
              value={values.city}
              aria-invalid={visibleError('city') !== undefined}
              aria-describedby={
                visibleError('city') ? 'checkout-city-error' : undefined
              }
              onChange={(event) => updateField('city', event.target.value)}
            />
            {visibleError('city') && (
              <p className="field-error" id="checkout-city-error">
                {visibleError('city')}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="checkout-address">Адрес *</label>
            <input
              id="checkout-address"
              name="address"
              type="text"
              autoComplete="street-address"
              required
              value={values.address}
              aria-invalid={visibleError('address') !== undefined}
              aria-describedby={
                visibleError('address') ? 'checkout-address-error' : undefined
              }
              onChange={(event) => updateField('address', event.target.value)}
            />
            {visibleError('address') && (
              <p className="field-error" id="checkout-address-error">
                {visibleError('address')}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="field">
        <label htmlFor="checkout-comment">Комментарий</label>
        <textarea
          id="checkout-comment"
          name="comment"
          rows={4}
          value={values.comment}
          aria-invalid={visibleError('comment') !== undefined}
          aria-describedby={
            visibleError('comment') ? 'checkout-comment-error' : undefined
          }
          onChange={(event) => updateField('comment', event.target.value)}
        />
        <span
          className={
            values.comment.length > 300
              ? 'character-count over-limit'
              : 'character-count'
          }
        >
          {values.comment.length} / 300
        </span>
        {visibleError('comment') && (
          <p className="field-error" id="checkout-comment-error">
            {visibleError('comment')}
          </p>
        )}
      </div>

      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}

      <button className="button checkout-submit" type="submit">
        Подтвердить заказ
      </button>
    </form>
  )
}

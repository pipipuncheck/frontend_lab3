import { useId } from 'react'
import { MAX_QUANTITY } from '../domain/cart'

interface QuantitySelectProps {
  value: number
  onChange: (value: number) => void
}

const QUANTITIES = Array.from(
  { length: MAX_QUANTITY },
  (_, index) => index + 1,
)

export function QuantitySelect({ value, onChange }: QuantitySelectProps) {
  const id = useId()

  return (
    <div className="field quantity-select-field">
      <label htmlFor={id}>Количество</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {QUANTITIES.map((quantity) => (
          <option key={quantity} value={quantity}>
            {quantity}
          </option>
        ))}
      </select>
    </div>
  )
}

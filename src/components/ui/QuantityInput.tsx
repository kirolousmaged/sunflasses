'use client'

import { useState } from 'react'

interface QuantityInputProps {
  value?: number
  onChange?: (qty: number) => void
  min?: number
  max?: number
}

export default function QuantityInput({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantityInputProps) {
  const [qty, setQty] = useState(value ?? 1)

  const current = value ?? qty

  const update = (next: number) => {
    const clamped = Math.max(min, Math.min(max, next))
    setQty(clamped)
    onChange?.(clamped)
  }

  return (
    <div className="flex flex-row items-stretch h-[50px] bg-boutiq-gray5">
      <button
        type="button"
        onClick={() => update(current - 1)}
        className="w-[50px] flex items-center justify-center text-boutiq-black text-xl font-light hover:bg-boutiq-gray8 transition-colors"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <div className="flex-1 flex items-center justify-center text-boutiq-black font-urbanist font-medium text-base min-w-[50px]">
        {current}
      </div>
      <button
        type="button"
        onClick={() => update(current + 1)}
        className="w-[50px] flex items-center justify-center text-boutiq-black text-xl font-light hover:bg-boutiq-gray8 transition-colors"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}

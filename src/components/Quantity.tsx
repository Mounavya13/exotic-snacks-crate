import { Minus, Plus } from 'lucide-react'

export function Quantity({ name, value, max, onChange }: { name: string; value: number; max: number; onChange: (value: number) => void }) {
  return <div className="quantity">
    <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`Decrease quantity for ${name}`}><Minus size={16} /></button>
    <input type="text" inputMode="numeric" pattern="[0-9]*" aria-label={`Quantity for ${name}`} value={value} onChange={(event) => {
      const amount = Number(event.target.value)
      if (Number.isInteger(amount)) onChange(Math.min(max, Math.max(1, amount)))
    }} />
    <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Increase quantity for ${name}`}><Plus size={16} /></button>
  </div>
}

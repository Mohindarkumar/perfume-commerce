import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react'

const OTP_LENGTH = 6

export function OtpInput({ onComplete }: { onComplete?: (code: string) => void }) {
  const [values, setValues] = useState<string[]>(Array(OTP_LENGTH).fill(''))
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  function updateValue(index: number, value: string) {
    if (!/^\d?$/.test(value)) return
    const next = [...values]
    next[index] = value
    setValues(next)
    if (value && index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus()
    if (next.every((digit) => digit !== '')) onComplete?.(next.join(''))
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>, index: number) {
    if (event.key === 'Backspace' && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted) return
    event.preventDefault()
    const next = Array(OTP_LENGTH).fill('')
    pasted.split('').forEach((digit, index) => {
      next[index] = digit
    })
    setValues(next)
    inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus()
    if (pasted.length === OTP_LENGTH) onComplete?.(next.join(''))
  }

  return (
    <div className="flex justify-between gap-2">
      {values.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el
          }}
          value={digit}
          onChange={(event) => updateValue(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          onPaste={handlePaste}
          inputMode="numeric"
          maxLength={1}
          aria-label={`Digit ${index + 1}`}
          className="size-12 rounded-md border border-border-strong bg-surface text-center text-lg text-text focus-visible:outline-none focus-visible:border-accent"
        />
      ))}
    </div>
  )
}

import { useId } from 'react'
import clsx from 'clsx'

const sizes = {
  sm: 'h-9 text-sm',
  md: 'h-12 text-base',
  lg: 'h-14 text-lg',
}

export default function Input({
  label,
  helperText,
  error,
  size = 'md',
  id,
  className,
  ...props
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error || helperText

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-bold">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        className={clsx(
          'w-full rounded-xl border-2 bg-white px-4 font-medium placeholder:text-tinta/40',
          'focus:outline-none motion-safe:transition-shadow',
          'disabled:cursor-not-allowed disabled:border-dashed disabled:bg-lilas',
          error
            ? 'border-tomate bg-tomate/10 shadow-[4px_4px_0_0_#F2412C]'
            : 'border-tinta focus:shadow-duro-cobalto',
          sizes[size],
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={clsx('text-sm', error ? 'font-bold text-tomate' : 'text-tinta/60')}>
          {message}
        </p>
      )}
    </div>
  )
}

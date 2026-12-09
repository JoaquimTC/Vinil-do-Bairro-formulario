import clsx from 'clsx'

const variants = {
  primary: 'bg-cobalto text-white',
  secondary: 'bg-gema text-tinta',
  success: 'bg-folha text-tinta',
  danger: 'bg-tomate text-white',
  outline: 'bg-white text-tinta',
}

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-base',
  lg: 'h-14 px-7 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...props
}) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-tinta font-bold shadow-duro',
        'motion-safe:transition-[transform,box-shadow] motion-safe:duration-100',
        'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#000]',
        'active:translate-x-1 active:translate-y-1 active:shadow-none',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-chiclete',
        'disabled:pointer-events-none disabled:border-dashed disabled:bg-white disabled:text-tinta/50 disabled:shadow-none',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

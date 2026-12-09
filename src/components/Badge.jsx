import clsx from 'clsx'

const variants = {
  default: 'bg-white',
  primary: 'bg-cobalto text-white',
  success: 'bg-folha',
  warning: 'bg-gema',
  danger: 'bg-tomate text-white',
}

// Visual de adesivo: contorno preto, levemente inclinado
export default function Badge({ variant = 'default', rounded = true, className, children }) {
  return (
    <span
      className={clsx(
        'inline-flex -rotate-2 items-center border-2 border-tinta px-2.5 py-0.5 text-xs font-bold',
        rounded ? 'rounded-full' : 'rounded-md',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

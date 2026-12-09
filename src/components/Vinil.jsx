import clsx from 'clsx'

const tamanhos = {
  sm: { disco: 'h-14 w-14', selo: 'h-5 w-5', furo: 'h-1 w-1' },
  lg: { disco: 'h-36 w-36', selo: 'h-14 w-14', furo: 'h-2 w-2' },
}

// Disco de vinil desenhado só com CSS. Gira quando `tocando` é true.
export default function Vinil({ cor = 'bg-chiclete', tamanho = 'lg', tocando = false, className }) {
  const t = tamanhos[tamanho]
  return (
    <div
      aria-hidden="true"
      className={clsx(
        'flex shrink-0 items-center justify-center rounded-full border-2 border-tinta bg-tinta',
        t.disco,
        tocando && 'motion-safe:animate-[spin_2.5s_linear_infinite]',
        className,
      )}
      style={{ backgroundImage: 'repeating-radial-gradient(circle, #000 0 3px, #2a2a2a 3px 4px)' }}
    >
      <div className={clsx('relative rounded-full border-2 border-tinta', t.selo, cor)}>
        <span
          className={clsx(
            'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tinta',
            t.furo,
          )}
        />
      </div>
    </div>
  )
}

import clsx from 'clsx'

// Parte 3: as cores de fundo e texto mudam de acordo com a prop `variant`
const variants = {
  success: {
    box: 'bg-folha text-tinta',
    icon: 'bg-white text-folha',
    simbolo: '✓',
    defaultTitle: 'Tudo certo',
  },
  error: {
    box: 'bg-tomate text-white',
    icon: 'bg-white text-tomate',
    simbolo: '✕',
    defaultTitle: 'Algo deu errado',
  },
  warning: {
    box: 'bg-gema text-tinta',
    icon: 'bg-tinta text-gema',
    simbolo: '!',
    defaultTitle: 'Atenção',
  },
}

export default function Alert({ variant = 'success', title, onClose, className, children }) {
  const style = variants[variant] ?? variants.success

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={clsx(
        'flex items-start gap-3 rounded-2xl border-2 border-tinta p-4 shadow-duro',
        style.box,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-tinta text-base font-extrabold',
          style.icon,
        )}
      >
        {style.simbolo}
      </span>
      <div className="flex-1 pt-0.5">
        <p className="font-extrabold">{title ?? style.defaultTitle}</p>
        {children && <p className="mt-0.5 text-sm font-medium">{children}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar alerta"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-2xl leading-none hover:bg-tinta/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          ×
        </button>
      )}
    </div>
  )
}

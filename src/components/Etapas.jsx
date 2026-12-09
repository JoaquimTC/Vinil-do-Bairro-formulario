import clsx from 'clsx'

// Indicador das etapas do formulário: concluída (verde), atual (amarela), próxima (branca)
export default function Etapas({ etapas, atual }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 sm:gap-3">
      {etapas.map((nome, i) => {
        const numero = i + 1
        const concluida = numero < atual
        const ativa = numero === atual
        return (
          <li key={nome} className="flex items-center gap-2 sm:gap-3">
            <span
              aria-current={ativa ? 'step' : undefined}
              className={clsx(
                'flex items-center gap-2 rounded-full border-2 border-tinta py-1 pl-1 pr-3 text-sm font-bold',
                concluida && 'bg-folha',
                ativa && 'bg-gema shadow-duro',
                !concluida && !ativa && 'bg-white text-tinta/60',
              )}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-tinta bg-white text-xs text-tinta">
                {concluida ? '✓' : numero}
              </span>
              {nome}
            </span>
            {numero < etapas.length && <span aria-hidden="true" className="h-0.5 w-4 bg-tinta sm:w-8" />}
          </li>
        )
      })}
    </ol>
  )
}

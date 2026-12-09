import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { Button, Vinil } from '../components'
import { discos, formatarPreco } from '../dados/discos'
import ResumoCarrinho from './ResumoCarrinho'

export default function EtapaDiscos({ carrinho, subtotal, onAdicionar, onDiminuir, onRemover, onAvancar }) {
  const [recemAdicionado, setRecemAdicionado] = useState(null)

  // Depois de 1,2 s o botão volta ao normal
  useEffect(() => {
    if (recemAdicionado === null) return
    const timer = setTimeout(() => setRecemAdicionado(null), 1200)
    return () => clearTimeout(timer)
  }, [recemAdicionado])

  function adicionar(disco) {
    onAdicionar(disco)
    setRecemAdicionado(disco.id)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <ul className="divide-y-2 divide-tinta overflow-hidden rounded-2xl border-2 border-tinta bg-white shadow-duro">
        {discos.map((disco) => {
          const adicionado = recemAdicionado === disco.id
          const noCarrinho = carrinho.find((item) => item.id === disco.id)
          return (
            <li key={disco.id} className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap">
              <Vinil cor={disco.cor} tamanho="sm" tocando={adicionado} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-extrabold leading-tight">{disco.titulo}</p>
                <p className="truncate text-sm text-tinta/70">{disco.artista}</p>
              </div>
              <p className="font-extrabold tabular-nums">{formatarPreco(disco.preco)}</p>
              <Button
                size="sm"
                variant={adicionado ? 'success' : 'primary'}
                onClick={() => adicionar(disco)}
                aria-label={`Adicionar ${disco.titulo} ao carrinho`}
                className={clsx('w-36', adicionado && 'motion-safe:animate-pop')}
              >
                {adicionado ? 'Adicionado ✓' : noCarrinho ? `Mais um (${noCarrinho.qtd})` : 'Adicionar'}
              </Button>
            </li>
          )
        })}
      </ul>

      <div className="space-y-4 lg:sticky lg:top-6">
        <ResumoCarrinho
          carrinho={carrinho}
          subtotal={subtotal}
          onAdicionar={onAdicionar}
          onDiminuir={onDiminuir}
          onRemover={onRemover}
        />
        <Button size="lg" fullWidth variant="secondary" disabled={carrinho.length === 0} onClick={onAvancar}>
          Continuar para seus dados
        </Button>
      </div>
    </div>
  )
}

import { Badge, Button } from '../components'
import { formatarPreco } from '../dados/discos'

// Lista os itens do carrinho. Sem as funções `on...`, vira um resumo só de leitura.
export default function ResumoCarrinho({ carrinho, subtotal, frete, onAdicionar, onDiminuir, onRemover }) {
  const editavel = Boolean(onAdicionar)
  const totalItens = carrinho.reduce((soma, item) => soma + item.qtd, 0)
  const total = subtotal + (frete ?? 0)

  return (
    <div className="rounded-2xl border-2 border-tinta bg-white shadow-duro">
      <div className="flex items-center justify-between border-b-2 border-tinta px-5 py-4">
        <h3 className="text-xl font-extrabold">Carrinho</h3>
        <Badge key={totalItens} variant={totalItens ? 'primary' : 'default'} className="motion-safe:animate-pop">
          {totalItens} {totalItens === 1 ? 'disco' : 'discos'}
        </Badge>
      </div>

      {carrinho.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-tinta/70">
          Seu carrinho está vazio. Adicione um disco da lista para começar.
        </p>
      ) : (
        <ul className="divide-y divide-tinta/20 px-5">
          {carrinho.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{item.titulo}</p>
                <p className="text-sm tabular-nums text-tinta/70">
                  {item.qtd} × {formatarPreco(item.preco)}
                </p>
              </div>
              {editavel ? (
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="outline" className="w-9 px-0" aria-label={`Tirar um ${item.titulo}`} onClick={() => onDiminuir(item.id)}>
                    −
                  </Button>
                  <span className="w-6 text-center font-bold tabular-nums">{item.qtd}</span>
                  <Button size="sm" variant="outline" className="w-9 px-0" aria-label={`Mais um ${item.titulo}`} onClick={() => onAdicionar(item)}>
                    +
                  </Button>
                  <button
                    type="button"
                    onClick={() => onRemover(item.id)}
                    className="ml-1 rounded-lg px-2 py-1 text-sm font-bold text-tomate underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-tomate"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <p className="font-bold tabular-nums">{formatarPreco(item.preco * item.qtd)}</p>
              )}
            </li>
          ))}
        </ul>
      )}

      <dl className="space-y-1 border-t-2 border-tinta px-5 py-4">
        {frete !== undefined && (
          <>
            <div className="flex justify-between text-sm">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{formatarPreco(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt>Frete</dt>
              <dd className="tabular-nums">{frete === 0 ? 'Grátis' : formatarPreco(frete)}</dd>
            </div>
          </>
        )}
        <div className="flex items-baseline justify-between">
          <dt className="font-bold">Total</dt>
          <dd className="text-2xl font-extrabold tabular-nums">{formatarPreco(total)}</dd>
        </div>
      </dl>
    </div>
  )
}

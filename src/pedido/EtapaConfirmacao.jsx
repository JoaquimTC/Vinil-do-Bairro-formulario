import { useState } from 'react'
import { Alert, Button } from '../components'
import { opcoesEntrega } from '../dados/discos'
import ResumoCarrinho from './ResumoCarrinho'

export default function EtapaConfirmacao({ carrinho, subtotal, dados, onVoltar, onNovoPedido }) {
  const [status, setStatus] = useState('revisando') // revisando | enviando | confirmado
  const entrega = opcoesEntrega.find((opcao) => opcao.id === dados.entrega)

  function confirmar() {
    setStatus('enviando')
    // Simula o tempo de resposta de um servidor
    setTimeout(() => setStatus('confirmado'), 900)
  }

  if (status === 'confirmado') {
    return (
      <div className="max-w-xl space-y-4">
        <Alert variant="success" title="Pedido confirmado">
          Valeu, {dados.nome.trim().split(' ')[0]}! O comprovante foi para {dados.email}.{' '}
          {entrega.id === 'retirada' ? 'Seus discos ficam prontos para retirada amanhã.' : 'Seus discos chegam em até 8 dias úteis.'}
        </Alert>
        <Button variant="outline" onClick={onNovoPedido}>
          Fazer outro pedido
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="space-y-6 rounded-2xl border-2 border-tinta bg-white p-6 shadow-duro-lg">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-bold text-tinta/70">Nome</dt>
            <dd className="text-lg font-bold">{dados.nome}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-tinta/70">E-mail</dt>
            <dd className="break-all text-lg font-bold">{dados.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-tinta/70">Entrega</dt>
            <dd className="text-lg font-bold">{entrega.nome}</dd>
            <dd className="text-sm text-tinta/70">{entrega.descricao}</dd>
          </div>
        </dl>
        <Alert variant="warning" title="Confira antes de confirmar">
          Discos usados não têm troca, só devolução em até 7 dias.
        </Alert>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={onVoltar} disabled={status === 'enviando'}>
            Editar dados
          </Button>
          <Button variant="success" className="flex-1" onClick={confirmar} disabled={status === 'enviando'}>
            {status === 'enviando' ? 'Confirmando…' : 'Confirmar pedido'}
          </Button>
        </div>
      </div>
      <ResumoCarrinho carrinho={carrinho} subtotal={subtotal} frete={entrega.preco} />
    </div>
  )
}

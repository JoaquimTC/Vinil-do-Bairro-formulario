import { useState } from 'react'
import { Etapas } from '../components'
import EtapaDiscos from './EtapaDiscos'
import EtapaDados from './EtapaDados'
import EtapaConfirmacao from './EtapaConfirmacao'

const nomesEtapas = ['Discos', 'Seus dados', 'Confirmação']
const dadosIniciais = { nome: '', email: '', entrega: 'retirada' }

// Parte 2: o estado do pedido inteiro fica aqui e desce para as etapas por props
export default function Pedido() {
  const [etapa, setEtapa] = useState(1)
  const [carrinho, setCarrinho] = useState([])
  const [dados, setDados] = useState(dadosIniciais)

  // Nunca usamos carrinho.push(): sempre criamos um array novo
  function adicionarItem(disco) {
    setCarrinho((atual) => {
      const existe = atual.some((item) => item.id === disco.id)
      if (existe) {
        return atual.map((item) => (item.id === disco.id ? { ...item, qtd: item.qtd + 1 } : item))
      }
      return [...atual, { ...disco, qtd: 1 }]
    })
  }

  function diminuirItem(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, qtd: item.qtd - 1 } : item))
        .filter((item) => item.qtd > 0),
    )
  }

  function removerItem(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id))
  }

  function novoPedido() {
    setCarrinho([])
    setDados(dadosIniciais)
    setEtapa(1)
  }

  // Valor derivado: calculado a cada renderização, não precisa de useState próprio
  const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.qtd, 0)

  return (
    <div className="space-y-8">
      <Etapas etapas={nomesEtapas} atual={etapa} />

      {etapa === 1 && (
        <EtapaDiscos
          carrinho={carrinho}
          subtotal={subtotal}
          onAdicionar={adicionarItem}
          onDiminuir={diminuirItem}
          onRemover={removerItem}
          onAvancar={() => setEtapa(2)}
        />
      )}
      {etapa === 2 && (
        <EtapaDados dados={dados} onMudar={setDados} onVoltar={() => setEtapa(1)} onAvancar={() => setEtapa(3)} />
      )}
      {etapa === 3 && (
        <EtapaConfirmacao
          carrinho={carrinho}
          subtotal={subtotal}
          dados={dados}
          onVoltar={() => setEtapa(2)}
          onNovoPedido={novoPedido}
        />
      )}
    </div>
  )
}

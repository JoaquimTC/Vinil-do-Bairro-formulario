import { useState } from 'react'
import { Button } from '../components'

// Parte 1: contador com useState.
// Cada chamada de setContagem agenda uma nova renderização do componente com o valor novo.
export default function Contador() {
  const [contagem, setContagem] = useState(0)
  const [explicacao, setExplicacao] = useState(null)

  function somarTresDoJeitoCerto() {
    // A função atualizadora recebe sempre o valor mais recente
    setContagem((atual) => atual + 1)
    setContagem((atual) => atual + 1)
    setContagem((atual) => atual + 1)
    setExplicacao('certo')
  }

  function somarTresDoJeitoErrado() {
    // `contagem` é o valor desta renderização: as três linhas calculam o mesmo número
    setContagem(contagem + 1)
    setContagem(contagem + 1)
    setContagem(contagem + 1)
    setExplicacao('errado')
  }

  return (
    <div className="grid gap-6 rounded-2xl border-2 border-tinta bg-white p-6 shadow-duro-lg md:grid-cols-[auto_1fr] md:items-center md:gap-10">
      <div className="flex h-40 w-40 items-center justify-center justify-self-center rounded-full border-2 border-tinta bg-gema">
        <span
          key={contagem}
          aria-live="polite"
          className="text-6xl font-extrabold tabular-nums tracking-tighter motion-safe:animate-pop"
        >
          {contagem}
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setContagem((atual) => atual - 1)}>
            −1
          </Button>
          <Button onClick={() => setContagem((atual) => atual + 1)}>+1</Button>
          <Button variant="success" onClick={somarTresDoJeitoCerto}>
            +3 com função atualizadora
          </Button>
          <Button variant="secondary" onClick={somarTresDoJeitoErrado}>
            +3 usando o valor atual
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              setContagem(0)
              setExplicacao(null)
            }}
          >
            Zerar
          </Button>
        </div>

        <p className="max-w-prose text-sm leading-relaxed">
          {explicacao === 'certo' &&
            'Subiu 3. Cada setContagem((atual) => atual + 1) recebeu o resultado da linha anterior antes de somar.'}
          {explicacao === 'errado' &&
            'Subiu só 1. As três chamadas usaram o mesmo valor de contagem, que só muda na próxima renderização.'}
          {!explicacao &&
            'Clique nos botões. A cada setContagem, o React renderiza o componente de novo com o valor atualizado.'}
        </p>
      </div>
    </div>
  )
}

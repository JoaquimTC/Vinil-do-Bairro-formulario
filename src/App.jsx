import Pedido from './pedido/Pedido'
import Contador from './secoes/Contador'

function Secao({ titulo, descricao, children }) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{titulo}</h2>
        {descricao && <p className="mt-1 max-w-prose text-tinta/70">{descricao}</p>}
      </div>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen pb-20">
      <header className="border-b-4 border-tinta bg-cobalto">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6 pb-10 pt-10">
          <div>
            <h1 className="text-5xl font-extrabold leading-[0.9] tracking-tighter text-gema sm:text-7xl">
              Vinil do Bairro
            </h1>
            <p className="mt-4 max-w-md text-lg font-medium text-white">
              Escolha seus discos, preencha seus dados e confirme o pedido em três etapas.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-6 pt-10">
        <Secao titulo="Monte seu pedido">
          <Pedido />
        </Secao>

        <Secao
          titulo="Contador com useState"
          descricao="Exercício guiado: veja o componente renderizar de novo a cada mudança de estado."
        >
          <Contador />
        </Secao>
      </main>
    </div>
  )
}

import { useState } from 'react'
import clsx from 'clsx'
import { Button, Input } from '../components'
import { formatarPreco, opcoesEntrega } from '../dados/discos'

// Parte 3: checkout com validação simples
export function validarDados(dados) {
  const erros = {}
  if (dados.nome.trim() === '') erros.nome = 'Digite seu nome para continuar.'
  if (dados.email.trim() === '') erros.email = 'Digite seu e-mail para receber o pedido.'
  else if (!/^\S+@\S+\.\S+$/.test(dados.email)) erros.email = 'Use o formato nome@dominio.com.'
  return erros
}

export default function EtapaDados({ dados, onMudar, onVoltar, onAvancar }) {
  const [erros, setErros] = useState({})

  function mudarCampo(campo, valor) {
    onMudar({ ...dados, [campo]: valor })
    // O erro some assim que a pessoa volta a digitar
    if (erros[campo]) setErros({ ...erros, [campo]: undefined })
  }

  function validarCampo(campo) {
    const novoErro = validarDados(dados)[campo]
    setErros({ ...erros, [campo]: novoErro })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const novosErros = validarDados(dados)
    setErros(novosErros)
    if (Object.keys(novosErros).length === 0) onAvancar()
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-xl space-y-6 rounded-2xl border-2 border-tinta bg-white p-6 shadow-duro-lg"
    >
      <Input
        label="Nome completo"
        placeholder="Ex.: Joaquim Lopes"
        autoComplete="name"
        value={dados.nome}
        onChange={(e) => mudarCampo('nome', e.target.value)}
        onBlur={() => validarCampo('nome')}
        error={erros.nome}
      />
      <Input
        label="E-mail"
        type="email"
        placeholder="nome@dominio.com"
        autoComplete="email"
        helperText="Mandamos o comprovante do pedido para este e-mail."
        value={dados.email}
        onChange={(e) => mudarCampo('email', e.target.value)}
        onBlur={() => validarCampo('email')}
        error={erros.email}
      />

      <fieldset className="space-y-2">
        <legend className="mb-1.5 text-sm font-bold">Entrega</legend>
        {opcoesEntrega.map((opcao) => {
          const marcada = dados.entrega === opcao.id
          return (
            <label
              key={opcao.id}
              className={clsx(
                'flex cursor-pointer items-center gap-3 rounded-xl border-2 border-tinta p-3',
                'has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-chiclete',
                marcada ? 'bg-gema shadow-duro' : 'bg-white',
              )}
            >
              <input
                type="radio"
                name="entrega"
                value={opcao.id}
                checked={marcada}
                onChange={() => mudarCampo('entrega', opcao.id)}
                className="h-5 w-5 accent-tinta"
              />
              <span className="flex-1">
                <span className="block font-bold">{opcao.nome}</span>
                <span className="block text-sm text-tinta/70">{opcao.descricao}</span>
              </span>
              <span className="font-bold tabular-nums">
                {opcao.preco === 0 ? 'Grátis' : formatarPreco(opcao.preco)}
              </span>
            </label>
          )
        })}
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <Button type="button" variant="outline" onClick={onVoltar}>
          Voltar para os discos
        </Button>
        <Button type="submit" variant="secondary" className="flex-1">
          Revisar pedido
        </Button>
      </div>
    </form>
  )
}

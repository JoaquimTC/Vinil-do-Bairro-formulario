export const discos = [
  { id: 1, titulo: 'Maré Alta', artista: 'Banda Sol de Madureira', preco: 89.9, cor: 'bg-chiclete' },
  { id: 2, titulo: 'Noites de Feira', artista: 'Trio Caramujo', preco: 129.9, cor: 'bg-gema' },
  { id: 3, titulo: 'Asfalto Quente', artista: 'Os Fuscas Azuis', preco: 159.0, cor: 'bg-folha' },
  { id: 4, titulo: 'Varanda', artista: 'Lia Moraes', preco: 74.5, cor: 'bg-tomate' },
  { id: 5, titulo: 'Rádio Pirata', artista: 'Coletivo Antena', preco: 99.0, cor: 'bg-lilas' },
  { id: 6, titulo: 'Último Trem', artista: 'Duo Plataforma', preco: 112.0, cor: 'bg-white' },
]

export const opcoesEntrega = [
  { id: 'retirada', nome: 'Retirar na loja', descricao: 'Pronto em 1 dia útil', preco: 0 },
  { id: 'correios', nome: 'Entrega pelos Correios', descricao: 'De 5 a 8 dias úteis', preco: 19.9 },
]

export function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

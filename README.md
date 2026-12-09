# Vinil do Bairro · Pedido

Formulário de pedido em três etapas para a **Vinil do Bairro**, uma loja fictícia de discos usados. Feito com **React + Vite + Tailwind CSS v3**, reaproveitando a biblioteca de componentes da atividade anterior (`Button`, `Badge`, `Input`, `Card` e `Alert`).

1. **Discos:** escolha os discos, ajuste as quantidades e acompanhe o total.
2. **Seus dados:** checkout com nome, e-mail e forma de entrega, com validação.
3. **Confirmação:** revise tudo e confirme o pedido.

Abaixo do pedido fica o **contador com `useState`** do exercício guiado.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Estrutura

```
src/
├── components/          # biblioteca de componentes (Tailwind + props)
│   ├── Alert.jsx  Badge.jsx  Button.jsx  Card.jsx  Input.jsx
│   ├── Etapas.jsx       # indicador das 3 etapas
│   └── Vinil.jsx        # disco desenhado com CSS
├── dados/discos.js      # produtos, opções de entrega e formatação de preço
├── pedido/
│   ├── Pedido.jsx       # guarda o estado (etapa, carrinho, dados) e as funções
│   ├── EtapaDiscos.jsx  # etapa 1: lista de produtos + feedback no botão
│   ├── ResumoCarrinho.jsx
│   ├── EtapaDados.jsx   # etapa 2: checkout com validação
│   └── EtapaConfirmacao.jsx
├── secoes/Contador.jsx  # Parte 1
├── App.jsx
├── index.css
└── main.jsx
```

## Parte 1 – Contador com `useState`

Arquivo: `src/secoes/Contador.jsx`

```jsx
const [contagem, setContagem] = useState(0)
```

O `useState` devolve um array com dois itens: o valor atual e a função que atualiza esse valor. Cada vez que `setContagem` é chamada, o React renderiza o componente de novo e o número na tela muda.

O contador tem dois botões de "+3" para mostrar esse ciclo na prática:

- **+3 usando o valor atual** chama `setContagem(contagem + 1)` três vezes, mas só soma 1. Durante essa renderização, `contagem` é sempre o mesmo número, então as três linhas pedem o mesmo valor.
- **+3 com função atualizadora** chama `setContagem((atual) => atual + 1)` três vezes e soma 3. Cada chamada recebe o resultado da anterior.

## Parte 2 – Pedido com estado gerenciado

Arquivo: `src/pedido/Pedido.jsx`

O estado do pedido inteiro fica no componente `Pedido` e desce para as etapas por props:

```jsx
const [etapa, setEtapa] = useState(1)
const [carrinho, setCarrinho] = useState([])
const [dados, setDados] = useState({ nome: '', email: '', entrega: 'retirada' })
```

**Adicionar item.** Se o disco já está no carrinho, cria um objeto novo com a quantidade +1. Se não está, cria um array novo com o disco no fim:

```jsx
function adicionarItem(disco) {
  setCarrinho((atual) => {
    const existe = atual.some((item) => item.id === disco.id)
    if (existe) {
      return atual.map((item) => (item.id === disco.id ? { ...item, qtd: item.qtd + 1 } : item))
    }
    return [...atual, { ...disco, qtd: 1 }]
  })
}
```

**Remover item** e **tirar uma unidade** usam `filter` e `map`, que também devolvem arrays novos:

```jsx
setCarrinho((atual) => atual.filter((item) => item.id !== id))
```

**Valor total.** Calculado com `reduce` a cada renderização. Como dá para tirar ele do carrinho, não precisa de um `useState` próprio:

```jsx
const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.qtd, 0)
```

Na confirmação, o frete da forma de entrega escolhida é somado ao subtotal.

**Feedback visual no botão.** Ao clicar em "Adicionar", o botão fica verde com "Adicionado ✓", dá um pulo rápido e o disco ao lado gira. Depois de 1,2 s volta ao normal. Também mostra quantas unidades daquele disco já estão no carrinho. O selo do carrinho pula sempre que a quantidade muda. As animações respeitam a preferência de "reduzir movimento" do sistema.

## Parte 3 – Checkout com validação

Arquivo: `src/pedido/EtapaDados.jsx`

```jsx
if (dados.nome.trim() === '') erros.nome = 'Digite seu nome para continuar.'
```

Quando o nome está vazio, o `Input` recebe a prop `error`. Ele fica com **borda vermelha** (`border-tomate`) e fundo avermelhado, e a mensagem de erro aparece embaixo em vermelho. O e-mail também é validado: não pode estar vazio e precisa ter o formato `nome@dominio.com`.

A validação acontece ao sair do campo e ao clicar em "Revisar pedido". O erro some assim que a pessoa volta a digitar. Enquanto houver erro, o formulário não avança para a confirmação.

## Parte 4 – Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React decide se precisa renderizar de novo comparando o estado antigo com o novo pela **referência**, com `Object.is`. Ele não olha item por item dentro do array, só confere se é o mesmo array na memória.

```jsx
// Errado
carrinho.push(item)
setCarrinho(carrinho)
```

O `push` muda o array original, mas a referência continua a mesma. Para o React, `carrinho` antigo e `carrinho` novo são o mesmo objeto, então ele pode concluir que nada mudou e **não atualizar a tela**. O dado mudou e a interface ficou para trás. Isso gera bugs difíceis de achar, como o total que não atualiza ou o item que só aparece depois de outro clique.

Mutar o estado também causa outros problemas:

- **Quebra o histórico.** Se outra parte do código guardou o array antigo (para desfazer uma ação, por exemplo), ela também é alterada, porque é o mesmo array.
- **Atrapalha otimizações.** `React.memo`, `useMemo` e `useEffect` comparam referências para saber se algo mudou. Com mutação, eles deixam de enxergar a mudança.
- **Deixa o código imprevisível.** Fica difícil saber quem alterou o quê e quando.

```jsx
// Certo
setCarrinho([...carrinho, item])
```

O **spread operator** (`...`) copia os itens do array antigo para um **array novo** e adiciona o item no fim. Como a referência é nova, o React percebe a mudança e renderiza de novo. O array antigo continua intacto. O mesmo vale para objetos: `{ ...item, qtd: item.qtd + 1 }` cria um objeto novo com a quantidade atualizada, sem mexer no original.

Neste projeto, todas as mudanças no carrinho seguem essa regra: `[...atual, novo]` para adicionar, `map` com `{ ...item }` para alterar e `filter` para remover. Os três sempre devolvem arrays novos.

**Resumo:** o estado no React deve ser tratado como imutável. Em vez de alterar, criamos uma cópia nova com a mudança e entregamos para a função atualizadora. O spread operator é o jeito mais simples de fazer essa cópia.

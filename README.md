# lp-digaxis

Landing page da **DigaXis Eventos** (cliente da galaxIA, WORK #1355). Primeiro rascunho, para aprovação.
React + Vite + Tailwind 4, no padrão das LPs da casa.

Copy: Google Doc "[Landing Page <> Diga X l Copy] 14/12" (card #1327), texto exato, 7 dobras.
Direção visual: **ingresso da festa** (escolhida pelo Marcelo em 14/12/2026). Cada dobra é um bilhete
separado por picote; o topo e o fim têm o canhoto vinho com o campo da data e o botão do WhatsApp.

## Rodar

```bash
bun install
bun run dev      # http://localhost:5201
bun run build
```

## O que falta (espaços reservados na página)

Molduras tracejadas com hachura = material do cliente. Carimbo "A confirmar" = dado que a copy deixou em XX.
Para achar no código: procurar por `<Reservado` e `<AConfirmar`.

| Falta | Onde entra |
|---|---|
| Número oficial do WhatsApp | `config.whatsappNumero` em `src/config.ts` (um lugar só; todos os botões usam) |
| Números da dobra 02 (cidades, eventos, fotos impressas) | `config.numeros` em `src/config.ts` (só o número; a página põe "+" e "mil") |
| Como funcionam o Totem e o Storymaker | `config.descricoes` em `src/config.ts` |
| Ano de início | `config.anoDeInicio` em `src/config.ts` |
| Logos das marcas corporativas (lista no dossiê do cliente) | faixa da dobra 02, só depois da autorização do cliente |
| Logo da DigaXis | cabeçalho. Os SVG em `../assets/` são da galaxIA, não do cliente |
| Foto ou vídeo do topo, portfólio (8), fotos e prints dos depoimentos (3), foto do Ludson e da Joeline | `<Reservado>` em `src/App.tsx`. Material cobrado no card #1354 |
| Domínio | sugestão do card: digaxiseventoslondrina.com.br |
| GTM e pixel Meta | comentário `PENDENTE` no `index.html` |

Sem número oficial, os botões abrem o WhatsApp com a mensagem pronta e a pessoa escolhe o contato.
A mensagem é a da copy: "Oi! Vim pelo site e quero ver se minha data está livre." Se a pessoa escolher a
data no canhoto, a mensagem leva a data junto.

**Grafia:** DigaXis, decidida pelo Marcelo em 15/12 (igual à logo e ao pedido no INPI). A copy original usava "Diga X".
O nome antigo "Diga X na Cabine" (dobra 06) ficou como está até o cliente confirmar a grafia dele.

## Prévia

`.github/workflows/pages.yml` publica no GitHub Pages a cada push no `main`, com noindex.
Na publicação no domínio próprio, o workflow sai e a faixa "Rascunho para aprovação" (topo do `App.tsx`) também.

**Prévia do link (WhatsApp e redes):** tags `og:` no `index.html` e a imagem `public/og.png` (1200x630), gerada a
partir de `og-imagem/og.html` (o comando está no próprio arquivo). Ao trocar de domínio, atualizar `og:url` e
`og:image` no `index.html`: o WhatsApp só lê imagem com endereço completo.

**Mensagem do WhatsApp:** fixa ("Oi! Vim pelo site e quero ver se minha data está livre."). O canhoto acrescenta a
data, se a pessoa escolheu, e o "Quero na festa" de cada ativação acrescenta "Tenho interesse em: {ativação}.".

## Design

Tokens provisórios em `src/index.css` (vermelho escuro `#7a1020`, preto `#161113`, branco), até existir o
arquivo de marca em `_design/marcas/`. Fontes servidas pelo próprio site: Big Shoulders Display (títulos)
e Hanken Grotesk (texto). Contrato de direção em `.impeccable/surfaces/`.

---
name: DigaXis Eventos
description: Ingresso de festa para cabine de fotos, espelho mágico e plataforma 360 em Londrina e região.
colors:
  vinho: "#7a1020"
  vinho-escuro: "#4f0a15"
  vinho-claro: "#f3d9dd"
  papel: "#ffffff"
  tinta: "#161113"
  tinta-suave: "#4b4347"
  linha: "#d8d0cd"
typography:
  hero:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.015em"
  titulo:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  numero:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  botao:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0.025em"
  rotulo:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.1em"
  corpo:
    fontFamily: "Hanken Grotesk Variable, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  nenhum: "0px"
spacing:
  margem-celular: "20px"
  margem: "32px"
  dobra-topo: "112px"
  dobra-base: "128px"
  conteudo: "72rem"
  canhoto: "26rem"
components:
  botao-canhoto:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.vinho}"
    typography: "{typography.botao}"
    rounded: "{rounded.nenhum}"
    padding: "12px 20px"
    height: "56px"
  botao-vinho:
    backgroundColor: "{colors.vinho}"
    textColor: "{colors.papel}"
    typography: "{typography.botao}"
    rounded: "{rounded.nenhum}"
    padding: "12px 24px"
    height: "56px"
  botao-flutuante:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.nenhum}"
    padding: "12px 20px"
    height: "56px"
---

# Design System: DigaXis Eventos

## Overview

**Creative North Star: "Ingresso da festa"**

A página é um ingresso impresso. Cada dobra é um bilhete inteiro numa cor só, destacado do seguinte por um picote em meia-lua. Papel branco, vinho chapado e tinta preta; nada de gradiente decorativo, nada de cartão arredondado. O topo e a chamada final são o ingresso com canhoto: corpo branco à esquerda, picote vertical pontilhado e o canhoto vinho à direita, que leva a área atendida, o campo DATA e o botão do WhatsApp.

O mundo foi escolhido pelo dono e é decisão fechada. A densidade é de impresso: títulos condensados em caixa alta, enormes, e corpo humanista curto. O estado aparece como marca física (carimbo, moldura tracejada), nunca só como cor.

**As cores são provisórias.** Vieram da logo do cliente, tiradas a olho. Quando existir o arquivo de marca em `_design/marcas/`, ele vence estes valores e este arquivo precisa ser refeito.

## Colors

Uma cor só em campo inteiro, com o branco do papel e o preto da tinta. Provisórias até o arquivo de marca.

### Primary
- **Vinho de ingresso** (vinho): fundo das dobras vinho, do canhoto e do botão "Quero montar meu combo"; texto dos nomes de ativação e das palavras de destaque do H1 sobre o papel; cor de seleção de texto.
- **Vinho de fundo de gaveta** (vinho-escuro): só o hover do botão vinho e o rodapé.
- **Rosa de papel tingido** (vinho-claro): rótulos e textos de apoio sobre o vinho; hover do botão do canhoto; a linha de novidade da lista (a 60%).

### Neutral
- **Papel de bilhete** (papel): fundo das dobras brancas, texto sobre o vinho, margem da foto impressa.
- **Tinta de impressão** (tinta): texto padrão, botão flutuante, contorno de foco, aviso de rascunho.
- **Tinta gasta** (tinta-suave): textos de apoio e chamadas sobre o papel.
- **Linha de corte** (linha): borda do cabeçalho, divisórias da lista de ativações, picote vertical.

### Named Rules
**A Regra da Capa de Disco.** Cada dobra é uma cor só, em campo inteiro, sem gradiente. O único gradiente do sistema é o corte seco papel/vinho do ingresso no computador, que funciona como emenda, não como degradê.

**A Regra do Foco Que Troca de Tinta.** O foco é contorno de 3px em tinta com 3px de afastamento; dentro de `.sobre-vinho` o contorno vira papel.

## Typography

**Display Font:** Big Shoulders Display, pesos 700 e 800 (com Arial Narrow)
**Body Font:** Hanken Grotesk Variable (com Segoe UI)

**Character:** O condensado de cartaz de festa grita a manchete; o grotesco humanista fala baixo e perto, como a voz da Joeline no WhatsApp.

### Hierarchy
- **Hero** (800, clamp de 3rem a 6rem, 0,88): só o H1 do topo, caixa alta.
- **Título** (800, clamp de 2,6rem a 5rem, 0,92): título de cada dobra, caixa alta, largura entre 13ch e 16ch.
- **Número** (800, 3,75rem, 1, tabular): indicadores da dobra 02.
- **Botão** (800, 1,25rem, caixa alta, tracking largo): todos os botões e links de ação.
- **Rótulo** (700, 0,875rem, tracking 0,1em, caixa alta): rótulo do campo de data e carimbos.
- **Chamada** (corpo a 1,25rem, 1,375): parágrafo logo abaixo do título, 34ch a 44ch. Nome de ativação e itens usam display 800 a 1,5rem.
- **Corpo** (400, 1,0625rem, 1,6): texto corrido, até 60ch.

### Named Rules
**A Regra da Caixa Alta Só no Condensado.** Caixa alta existe só no display. O corpo nunca vai em caixa alta.

**A Regra do Algarismo de Bilhete.** Data e números usam algarismos tabulares, como a numeração de um ingresso.

## Layout

Coluna de conteúdo de 72rem centralizada, margens de 20px no celular e 32px a partir de 640px. Dobra comum: 80px em cima e 96px embaixo no celular, 112px e 128px no computador. O ingresso, a partir de 768px, vira grade de três colunas: texto, picote vertical de 6px e canhoto de 26rem; o vinho do canhoto vai até a borda direita da tela. No celular o canhoto desce para baixo do texto, separado pelo picote horizontal, e a foto impressa vem depois do botão, para o botão caber na primeira tela.

As dobras se empilham com z-index decrescente (a de cima fica por cima) para que os furos do picote mostrem a dobra seguinte. Listas são linhas com divisória, não grade de cartões; o portfólio é mosaico em colunas (2, 3 e 4).

## Elevation & Depth

Plano por padrão. A profundidade vem da sobreposição das dobras pelo picote, não de sombra. A única sombra é ambiente e serve a objetos soltos sobre o papel.

### Shadow Vocabulary
- **Flutuante** (`0 8px 24px -6px` de tinta a 45%): botão flutuante de WhatsApp e foto impressa presa no canhoto. Mais nada.

### Named Rules
**A Regra do Papel Solto.** Só ganha sombra o que está solto em cima do ingresso (a foto impressa e o botão flutuante). Dobra, canhoto, lista e moldura são planos.

## Shapes

Cantos retos em tudo (0px), inclusive no campo de data. As formas do mundo são as do ingresso: picote em meia-lua de 9px de raio na base das dobras (repetido a cada 23,4px), picote vertical pontilhado entre corpo e canhoto, bordas de 2px, tracejado para o que é provisório. Inclinações pequenas são vocabulário do papel: foto impressa a -2°, carimbo a -2°, canhoto que cede -1,5° no hover.

## Components

### Botões
- **Forma:** cantos retos, altura mínima de 56px, texto de botão com seta lucide à direita.
- **Botão do canhoto:** papel com texto vinho, seta diagonal; hover em vinho-claro. É a ação principal.
- **Botão vinho:** vinho com texto papel, em dobra branca; hover em vinho-escuro.
- **Botão flutuante:** tinta com texto papel, ícone de conversa, sombra flutuante, fixo no canto inferior direito; sobe 2px no hover.
- **Link de ação:** texto de botão sublinhado (2px, afastamento de 4px), sublinhado vinho sobre o papel; hover em vinho. Usado no cabeçalho e no "Quero na festa" de cada ativação.
- **Movimento:** cor em 200ms; a seta anda 4px (ou 2px na diagonal) em 300ms com a curva de saída `cubic-bezier(0.16, 1, 0.3, 1)`.

### Campo de data
- **Estilo:** só a linha de baixo, 2px em papel, fundo transparente, data em display 700 tabular de 1,5rem a 1,875rem. Campo de assinatura do ingresso, não caixa de formulário.
- **Rótulo:** estilo rótulo, em vinho-claro, sempre dizendo "(opcional)".

### Canhoto (assinatura)
Bloco vinho com área atendida, campo de data, botão e a linha "Abre o WhatsApp com a mensagem pronta". No computador com mouse, cede como bilhete prestes a destacar (-1,5° e 2px para cima, 450ms, curva de saída); no toque não mexe.

### Foto impressa (assinatura)
Margem de papel de 12px (16px embaixo), inclinada a -2°, sombra flutuante, presa no canhoto do topo. Endireita no hover com mouse, 450ms.

**Lista de ativações.** Linhas com divisória em linha e régua de 2px em tinta no topo; nome em vinho à esquerda (13rem), texto e link à direita. Novidade ganha fundo vinho-claro a 60% e carimbo.

**Carimbo.** Moldura de 2px na cor do texto, rótulo em caixa alta, inclinado a -2°. Marca de estado ("Novidade", "A confirmar", "Espaço reservado"), nunca enfeite.

### Espaço reservado (provisório)
Moldura tracejada de 2px com hachura diagonal a 9% da cor do texto, carimbo, título do que vai entrar e o formato (16:9, 4:3, 3:2, 1:1, 4:5, 9:16). Sai quando o material do cliente chega; a foto real assume a mesma proporção.

**Faixa de marcas.** Rola de lado em 32s, linear, entre bordas tracejadas; pausa no hover e por um botão "Pausar a faixa" com altura de 44px.

**Movimento.** Uma curva só, a de saída. Com `prefers-reduced-motion` a faixa para, o canhoto e a foto não se mexem e a rolagem suave desliga.

## Do's and Don'ts

### Do:
- **Do** separar dobras com picote em meia-lua e empilhar a de cima por cima.
- **Do** levar toda ação para o WhatsApp com a mensagem pronta; a data, quando preenchida, vai junto.
- **Do** marcar o que falta com carimbo "A confirmar" ou moldura de espaço reservado, e trocar pelo material real quando chegar.
- **Do** manter alvos de toque de 44px ou mais, e 56px nos botões.

### Don't:
- **Don't** arredondar cantos nem usar cartão com sombra.
- **Don't** usar gradiente dentro de uma dobra nem uma segunda cor de destaque fora da família vinho.
- **Don't** pôr sombra em superfície que não esteja solta sobre o papel.
- **Don't** inventar número, depoimento, logo de marca ou foto de banco de imagem para preencher um espaço reservado.
- **Don't** tratar a moldura tracejada ou o aviso de rascunho como acabamento: são andaime e saem na versão final.
- **Don't** pôr rótulo pequeno em caixa alta acima de título como enfeite; rótulo existe só para nomear campo ou dado.

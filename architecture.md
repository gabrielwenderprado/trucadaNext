# Arquitetura e direção visual

## Movimento

Desportivo editorial / mesa de truco contemporânea: contraste forte, tipografia condensada e superfícies escuras com acentos vermelhos.

## Princípios

1. Informação de jogo em primeiro plano.
2. Cards compactos e densos, sem desperdício de espaço.
3. Vermelho como ação e energia; branco como leitura; preto como palco.
4. Mobile-first sem perder a presença visual em ecrãs grandes.

## Stack

Aplicação estática sem dependências de build: HTML, CSS e JavaScript de browser. Dados persistem em localStorage. Manifest e service worker fornecem comportamento PWA. O servidor de desenvolvimento é Python HTTP server na porta 3000.

## Interação

A pontuação é explícita e imediata. Tento adiciona um ponto; Truco abre um modal para escolher 3, 6, 9 ou 12. O encerramento grava a rodada e atualiza o ranking.

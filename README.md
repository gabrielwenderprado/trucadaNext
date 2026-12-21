# Trucada Next

Aplicação web responsiva para placar e ranking de truco entre amigos, com visual inspirado na referência enviada: preto, branco e vermelho, detalhes editoriais e interface compacta.

## Executar

Abra `index.html` através de um servidor HTTP local. Por exemplo:

```bash
python3 -m http.server 3000
```

Depois aceda a `http://localhost:3000`.

## Funcionalidades

O projeto inclui pódio dos três primeiros em três degraus, temporadas independentes de 2026 e 2027, aba Troféu com os três últimos campeões, ranking completo, histórico compacto, edição dos nomes dos times, fotos locais dos jogadores e persistência em `localStorage`. A Trucada Next sorteia os 7 jogadores em equipas de 3 contra 4. O marcador tem Tento (+1), correção (-1), Truco (+3, +6, +9 ou +12) e encerra automaticamente a partida quando uma equipa chega aos 12 pontos.

Cada jogador começa com 1.000 fichas virtuais exibidas como “reais” e pode escolher uma entrada entre 50 e 100. A entrada de 50 é a base da disputa; a diferença até 100 é um bônus contra o banco do sistema, que começa com 1.000. Um jogador com saldo insuficiente pode ser marcado como patrocinado: cada colega paga mais 30 fichas, gerando equipas patrocinadas de 210 (3 jogadores) ou 290 (4 jogadores). O ranking financeiro mostra o mais rico, o mais pobre, o saldo de cada jogador e o histórico de perdas.

Para instalar no telemóvel, abra a aplicação num navegador compatível com PWA e use o botão **Instalar** ou a opção equivalente do navegador. O service worker permite o carregamento básico offline depois da primeira visita. A lógica financeira foi validada com 5.000 simulações automatizadas em `tests/economy-simulation.js`.

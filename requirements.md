# Requisitos — Trucada Next

A aplicação usa uma interface profissional e compacta, inspirada na referência preta, branca e vermelha. O pódio mostra os três primeiros lugares em três degraus, permite editar nomes e adicionar fotos locais, e existe uma aba Troféu com os três últimos campeões.

O produto mantém ranking completo, histórico resumido e persistência via localStorage. As temporadas de 2026 e 2027 são independentes: a tela mostra apenas o pódio e o histórico do ano selecionado.

O marcador tem dois times, Tento (+1), correção (-1) e Truco (+3, +6, +9 ou +12). Quando uma equipa chega aos 12 pontos, a partida termina automaticamente e essa equipa é declarada campeã. A Trucada Next sorteia os 7 jogadores em duas equipas, sempre 3 contra 4.

A aplicação é instalável em dispositivos móveis como PWA, com cache offline básico. A entrega é feita em ZIP após validação por servidor local, HTTP e testes de interação.

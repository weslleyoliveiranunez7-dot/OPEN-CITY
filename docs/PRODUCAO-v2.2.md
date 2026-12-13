# OPEN CITY — PLANO DE PRODUÇÃO v2.2
**Plano técnico-narrativo para continuar o projeto existente**

## 1. Estado real do pacote recebido

O ZIP de entrada contém:
- `index.html` como jogo Canvas em arquivo único.
- `RELATORIO-v2.0.md`, `RELATORIO-v2.1.md`, `PROGRESSO.md` e `PROGRESSO.txt`.
- Protótipo com mapa, personagem, trânsito, NPCs, veículos, grau, economia, inventário, missões básicas, polícia/facções, salvamento, documentos, empregos, governo, justiça, calendário, vida social, serviços públicos, celular, menu e tela inicial.

**Importante:** os relatórios dizem que houve validação de sintaxe e testes simulados em Node/DOM. Não há confirmação de teste real em navegador ou celular. O conteúdo narrativo de 72 missões deste pacote é planejamento novo, não funcionalidade já implementada no `index.html`.

## 2. Regras de continuidade

1. Preservar o `index.html` e todos os sistemas existentes.
2. Não apagar ou reescrever sistemas sem autorização.
3. Fazer cópia/backup antes de cada versão.
4. Implementar uma etapa por vez, com versão e changelog.
5. Não declarar “feito” sem teste correspondente.
6. Testar em navegador e Android real, especialmente toque, desempenho, salvamento e áudio.
7. Não tentar implementar 72 missões de uma vez.
8. Separar roteiro, dados de missão, lógica do jogo e apresentação visual sempre que possível.
9. Manter identidade visual própria; usar GTA V como referência de qualidade estrutural, não copiar interface, mapa, personagens ou assets.
10. Violência ficcional sem gore; sistemas criminosos sem instruções do mundo real.

## 3. Arquitetura recomendada

O protótipo atual é um `index.html` único. Para a expansão, manter compatibilidade inicialmente e migrar com cuidado para módulos:

```text
OPEN-CITY/
├── index.html
├── assets/
│   ├── sprites/
│   ├── portraits/
│   ├── tiles/
│   ├── vehicles/
│   ├── audio/
│   └── ui/
├── data/
│   ├── missions/
│   │   ├── chapter_01.json
│   │   ├── chapter_02.json
│   │   └── ...
│   ├── characters.json
│   ├── locations.json
│   ├── news.json
│   └── events.json
├── src/
│   ├── core/
│   │   ├── game-state.js
│   │   ├── save-manager.js
│   │   └── scene-manager.js
│   ├── narrative/
│   │   ├── mission-manager.js
│   │   ├── dialogue-manager.js
│   │   ├── cutscene-manager.js
│   │   └── consequence-manager.js
│   ├── systems/
│   │   ├── phone.js
│   │   ├── news.js
│   │   ├── relationships.js
│   │   └── calendar.js
│   └── ui/
│       ├── subtitles.js
│       └── mission-hud.js
├── docs/
│   ├── HISTORIA_CAMPANHA.md
│   ├── PRODUCAO.md
│   └── DIRECAO_CINEMATOGRAFICA.md
└── tests/
    ├── mission-flow.md
    └── regression-checklist.md
```

A estrutura acima é o destino recomendado. Não mover o projeto inteiro para essa arquitetura antes de validar o protótipo atual. Primeiro criar um carregador de dados de missão compatível com o `index.html`.

## 4. Modelo de dados de missão

Cada missão deve ser declarativa. Exemplo de estrutura:

```json
{
  "id": "OC_CH01_M01",
  "title": "Turno de risco",
  "chapter": 1,
  "type": "story",
  "location": "porto_cinza",
  "characters": ["davi", "afonso", "leo"],
  "prerequisites": [],
  "objectives": [
    {"id": "talk_leo", "label": "Fale com Léo", "type": "interact"},
    {"id": "reach_yard", "label": "Chegue ao pátio", "type": "location"},
    {"id": "check_area", "label": "Confira a área", "type": "interact"}
  ],
  "cutscenes": ["CS_CH01_M01_A", "CS_CH01_M01_C"],
  "consequences": {
    "setFlags": ["incident_port_started"],
    "relationshipChanges": {"leo_trust": 1},
    "news": ["news_port_incident_01"]
  },
  "rewards": {"money": 0, "xp": 100},
  "next": ["OC_CH01_M02"]
}
```

Não codificar consequências apenas em texto. Elas devem atualizar o estado real do jogo e ser salvas.

## 5. Primeira missão — requisitos de implementação

**Missão 01: Turno de risco.**

### Sistemas necessários
- Trigger de início no Porto da Cinza.
- Diálogo com retratos ou balões de fala.
- Câmera com interpolação e pontos de foco.
- Cutscene com bloqueio temporário de controles.
- Retorno suave ao gameplay.
- Objetivos em HUD discreto.
- Áudio ambiente e mixagem contextual.
- Estado do incidente salvo.
- Notícia desbloqueada no app Notícias.
- Consequência persistente em diálogos e investigação.

### Sequência técnica sugerida
1. `missionManager.start("OC_CH01_M01")`
2. Carregar estado e posição inicial.
3. Reproduzir `CS_CH01_M01_A`.
4. Liberar controle para tutorial.
5. Atualizar objetivos por eventos de interação.
6. Disparar sequência do acidente com timeline de câmera/áudio.
7. Marcar incidente e atualizar variáveis.
8. Jogador conversa com NPCs; salvar escolhas.
9. Iniciar cena do escritório.
10. Encerrar missão e desbloquear missão 02.

### Cutscene em 2D
- Câmera top-down com zoom suave e pequenas mudanças de ângulo simuladas por composição.
- Usar enquadramentos por camadas: primeiro plano, personagens, fundo.
- Animações curtas em spritesheets; não depender de animação facial complexa na primeira versão.
- Para expressões, usar 3–5 variações de retrato: neutro, irritado, assustado, triste e determinado.
- Legendas com nome do personagem e opção de velocidade.
- Trilha original e mixagem com ducking; não usar música protegida sem licença.

## 6. Fases de produção

### Fase 0 — Auditoria e segurança do projeto
**Objetivo:** estabelecer uma base confiável.
- Abrir `index.html` em navegador desktop.
- Testar no Android em orientação horizontal.
- Verificar menu, toque, direção, colisões, missões atuais, celular, save/load.
- Registrar FPS aproximado em aparelho de entrada.
- Criar cópia `v2.2-base`.
**Aceite:** nenhum sistema atual regrediu; bugs conhecidos documentados.

### Fase 1 — Fundação narrativa
- Criar gerenciador de missões por dados.
- Criar flags e variáveis de relacionamento.
- Criar sistema de pré-requisitos e desbloqueios.
- Integrar missão de teste curta.
**Aceite:** missão pode começar, avançar, falhar, concluir e persistir após fechar/reabrir.

### Fase 2 — Diálogo e cutscene
- Caixa de diálogo, retratos, fila de falas e pausa.
- Câmera interpolada, foco em NPC e transições.
- Controle de entrada durante cutscene.
- Legendas, opção de pular e opção de rever cenas-chave.
**Aceite:** uma cutscene pode alternar gameplay/cena sem travar o jogo.

### Fase 3 — Vertical slice da missão 01
- Construir apenas o trecho do Porto da Cinza necessário.
- Implementar NPCs e diálogos da abertura.
- Implementar acidente de forma não gráfica.
- Implementar escritório, discussão e encerramento.
- Integrar notícia e consequência.
**Aceite:** missão 01 completa e rejogável; teste no Android real.

### Fase 4 — Capítulo 1 completo (missões 01–06)
- Criar locais necessários.
- Criar variações de diálogo.
- Criar estado da investigação.
- Criar tutorial de entregas.
**Aceite:** capítulo pode ser concluído do início ao fim sem intervenção de debug.

### Fase 5 — Vida civil e capítulo 2 (07–13)
- Melhorar sistema de entrega e clientes recorrentes.
- Ligar economia à rotina de Celina.
- Criar eventos e encontros opcionais.
**Aceite:** fase cotidiana tem variedade, não apenas repetir checkpoint.

### Fase 6 — Raul e capítulo 3 (14–22)
- Criar personagens e interiores essenciais.
- Criar consequências narrativas dos negócios fictícios.
- Implementar reputação local e notícias.
**Aceite:** escolhas alteram diálogos e ao menos duas missões futuras.

### Fase 7 — Negócio, roubo e prisão (23–42)
- Criar gestão narrativa simples da loja.
- Criar grupos locais com conflitos ficcionais.
- Criar capítulo penitenciário com rotina, diálogo e personagens.
- Criar fuga como sequência cinematográfica abstrata, sem procedimentos reais.
**Aceite:** capítulo tem começo, meio e fim; escolhas de aliados refletem no desfecho.

### Fase 8 — Maria Lúcia e passagem do tempo (43–56)
- Sistema de relacionamento com limites e escolhas próprias.
- Rotina civil, casa, trabalho e passagem temporal.
- Cena da porta e perda do emprego.
**Aceite:** relação tem diálogos independentes e não é apenas barra de romance.

### Fase 9 — Colômbia e retorno (57–68)
- Criar mapa compacto e distinto, sem precisar simular um país inteiro.
- Criar NPCs locais e missões de exploração.
- Plantar pistas sobre Jeremias.
- Criar cena independente de Maria Lúcia.
**Aceite:** viagem muda o estado narrativo e prepara a revelação.

### Fase 10 — Praia e encerramento (69–72)
- Evento com NPCs, barracas, jornalista, palco e público.
- Diálogos de encerramento e variações conforme escolhas.
- Final ambíguo, mar como símbolo e tela FIM.
**Aceite:** clímax funciona com as consequências acumuladas.

### Fase 11 — Polimento e lançamento
- Revisão de ritmo e duração.
- Testes de salvamento em cada capítulo.
- Otimização para Android de entrada.
- Legendas, controles ajustáveis e acessibilidade.
- Créditos e licenças de assets/áudio.
**Aceite:** campanha completa testada, sem bloqueios críticos e com desempenho estável.

## 7. Prioridade de produção

| Prioridade | Entrega | Motivo |
|---|---|---|
| P0 | Testar o protótipo atual no Android | Evita construir sobre base instável |
| P0 | Sistema de missão por dados | Necessário para 72 missões |
| P0 | Diálogo e cutscene | Necessário para a abertura |
| P1 | Missão 01 completa | Vertical slice para validar o padrão |
| P1 | Capítulo 1 completo | Primeiro conteúdo jogável de campanha |
| P2 | Capítulos 2–4 | Expansão da cidade e conflito |
| P2 | Prisão | Capítulo narrativamente central |
| P3 | Maria Lúcia e passagem de tempo | Contraste emocional |
| P3 | Colômbia | Novo cenário e virada narrativa |
| P3 | Final da praia | Encerramento da campanha |
| P4 | Secundárias e eventos dinâmicos | Conteúdo de profundidade e longevidade |

## 8. Checklist de qualidade por missão

- [ ] A missão altera história, personagem ou mundo?
- [ ] Tem começo, desenvolvimento e encerramento?
- [ ] O objetivo é claro sem excesso de texto?
- [ ] Há pelo menos um momento específico memorável?
- [ ] O jogador faz algo, em vez de apenas assistir?
- [ ] Há consequência visível?
- [ ] A missão respeita continuidade e cronologia?
- [ ] A missão pode ser salva e retomada?
- [ ] Não depende de procedimento criminoso real?
- [ ] Desempenha bem no Android de entrada?

## 9. Testes obrigatórios

1. Novo jogo e primeiro início.
2. Fechar o app durante missão e continuar.
3. Concluir missão e verificar desbloqueio.
4. Falhar missão e tentar novamente.
5. Verificar flags e relações após reiniciar.
6. Verificar notícia no celular.
7. Verificar que cutscene bloqueia controles e devolve controle.
8. Verificar legendas e áudio em volume baixo.
9. Verificar tela horizontal e botões em aparelhos menores.
10. Verificar desempenho com trânsito e NPCs.
11. Verificar saves antigos do protótipo.
12. Confirmar que sistemas antigos não foram removidos.

## 10. Definição de pronto

O roteiro v2.2 está pronto para servir como base de produção. A campanha ainda não está implementada no jogo. A próxima entrega de desenvolvimento recomendada é **v2.3 — sistema de missões narrativas + diálogo/cutscene + vertical slice da missão 01**, preservando o protótipo atual.

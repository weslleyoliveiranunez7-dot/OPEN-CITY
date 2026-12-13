# OPEN CITY — MATRIZ DE SISTEMAS E DESBLOQUEIOS v2.3
**Planejamento de sistemas permanentes por etapa da campanha**

## 1. Princípio de produção

As missões apresentam, ensinam ou contextualizam sistemas, mas não limitam seu uso àquela missão. Quando um sistema é liberado, ele passa a integrar o mundo aberto e pode ser usado em qualquer capítulo compatível.

Cada sistema tem um estado:
- **CRIAR:** implementar a mecânica e sua interface.
- **LIBERAR:** tornar acessível após a missão indicada.
- **EVOLUIR:** adicionar novas opções ou profundidade.
- **CONTEXTUAL:** só funciona em locais, veículos ou situações adequadas.

A missão que apresenta um sistema não deve ser confundida com o sistema inteiro. Exemplo: uma missão apresenta um posto; depois dela, abastecer funciona em todos os postos do mapa.

## 2. Regras importantes de design

- Os sistemas devem ser ficcionais e próprios de um videogame.
- Minigames de veículos devem usar símbolos, ritmo, memória e feedback visual inventados; não representar instruções reais de ligação elétrica ou partida de veículos.
- O sistema de armas é abstrato e voltado ao balanceamento arcade: inventário, categorias fictícias, animações genéricas, munição como recurso de jogo e consequências. Não incluir instruções reais de uso, manutenção, aquisição ou combate.
- Roubo de veículos deve ser uma mecânica narrativa abstrata, sem ensinar técnicas reais de furto.
- Toda ação arriscada pode gerar consequências persistentes: testemunhas, alarme, notícias, investigação, danos, perda de confiança e custos.
- O jogador deve poder escolher caminhos não violentos em várias situações.

## 3. Matriz de sistemas por missão

### Capítulo 1 — O preço de cem reais

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 01 — Turno de risco | Sistema de objetivos, diálogos, cutscene, câmera de foco, eventos de mundo, interação contextual, tutorial de veículo e salvamento de estado | CRIAR e manter como base |
| Missão 02 — Só cem | Sistema de escolhas em diálogo, flags narrativas, reputação inicial e consequências | CRIAR; escolhas persistem |
| Missão 03 — A cidade ouviu | Sistema de procurado/investigação em nível narrativo, testemunhas, registro de ocorrências e notícias reativas | CRIAR; fica ativo |
| Missão 04 — Sem testemunha perfeita | Sistema de confiança entre personagens, versões conflitantes e registro de pistas | CRIAR; reutilizado em toda a campanha |
| Missão 05 — A conta de Celina | Sistema de despesas domésticas, ajuda familiar, carteira e orçamento básico | CRIAR; manter no mundo aberto |
| Missão 06 — Recomeço de aplicativo | Sistema de emprego, entregas, pedidos, avaliação, pagamento e aplicativo de trabalho | CRIAR; entregas ficam disponíveis |

**Sistemas permanentes do capítulo:** missões, diálogos, escolhas, reputação, notícias, investigação narrativa, economia básica, empregos e entregas.

### Capítulo 2 — Uma entrega de cada vez

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 07 — Pedido trocado | Sistema de pedidos, itens transportados, cliente e avaliação | EVOLUIR entregas |
| Missão 08 — Chuva no Cajueiro | Clima dinâmico, piso molhado e variação de dirigibilidade arcade | CRIAR; clima global |
| Missão 09 — Cliente do quarto andar | Sistema de contatos, mensagens e clientes recorrentes | CRIAR; celular expandido |
| Missão 10 — Marmita de domingo | Rotina familiar, agenda, convites e calendário | CRIAR; eventos sociais |
| Missão 11 — Corrida contra o relógio | **Sistema de combustível:** medidor, consumo arcade, postos, abastecimento, preço variável e aviso de combustível baixo | CRIAR; abastecimento global |
| Missão 12 — A conta não fecha | Garagem, veículos salvos, propriedade, troca de veículo e despesas de manutenção | CRIAR; garagem permanente |
| Missão 13 — Raul paga em dinheiro | Contatos de trabalho, convites de serviço e reputação com grupos | EVOLUIR celular e reputação |

**Sistema de combustível — escopo**
- Cada veículo tem capacidade fictícia, consumo arcade e nível de combustível.
- Postos são pontos de interação no mapa.
- Abastecer: parar na área indicada, abrir interface simples, escolher quantidade ou completar tanque e pagar.
- Preço pode variar por região e evento do mundo.
- Veículo sem combustível não desaparece: entra em estado de pane e oferece opções de assistência, reboque ou deslocamento a pé.
- Motocicletas e carros usam a mesma lógica, com parâmetros diferentes.
- Não simular mecânica real; foco em clareza e diversão.

### Capítulo 3 — O homem que tinha uma oportunidade

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 14 — Café com Raul | Sistema de relações com organizações e tarefas encadeadas | CRIAR |
| Missão 15 — O escritório sem placa | Inventário expandido, itens de missão e armazenamento | CRIAR |
| Missão 16 — Central de promessas | Sistema de investigação de negócios fictícios, documentos narrativos e escolhas de denúncia/omissão | CRIAR |
| Missão 17 — Noite de inauguração | Eventos com multidão, reputação pública e agenda de eventos | EVOLUIR |
| Missão 18 — O cassino de mentira | Minigames de salão fictícios, fichas de jogo sem dinheiro real e atividades sociais | CRIAR |
| Missão 19 — O dinheiro dos outros | Sistema de reparação, favores, dívidas e consequências para NPCs | EVOLUIR economia |
| Missão 20 — Favor não é presente | Sistema de aliados, pedidos de ajuda e favores pendentes | EVOLUIR relações |
| Missão 21 — O nome na fachada | Propriedade/negócio, estoque abstrato, funcionários, despesas e reputação local | CRIAR |
| Missão 22 — O bairro tem dono? | Sistema de territórios narrativos, tensão entre grupos e influência local | CRIAR |

**Sistemas permanentes do capítulo:** negócios, propriedades, estoque abstrato, atividades de salão, aliados, favores, reputação de bairro e relações com organizações.

### Capítulo 4 — Dono de alguma coisa

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 23 — Porta aberta | Personalização básica de loja e melhoria de propriedade | EVOLUIR negócios |
| Missão 24 — O preço da proteção | Sistema de despesas recorrentes, contratos e compromissos | EVOLUIR economia |
| Missão 25 — O outro lado do balcão | Funcionários, moral, turnos e conflitos de trabalho | CRIAR |
| Missão 26 — Feira de domingo | Feira dinâmica, vendedores, compras e eventos comunitários | CRIAR |
| Missão 27 — A noite dos refletores | Sistema de eventos esportivos, público e incidentes dinâmicos | EVOLUIR eventos |
| Missão 28 — Um plano grande demais | Planejamento de missão por objetivos e estados, sem procedimentos reais | EVOLUIR framework de missões |
| Missão 29 — A cidade em silêncio | Preparação narrativa, seleção de aliados e estado de alerta | EVOLUIR escolhas |
| Missão 30 — O roubo que não virou história | Sistema de sequência de crise, alarme de cenário, resposta policial fictícia e consequências persistentes | EVOLUIR investigação e procurado |
| Missão 31 — Matrícula no Pavilhão | Sistema de prisão, perda temporária de acesso a itens/veículos e estado de capítulo | CRIAR |

### Capítulo 5 — Pavilhão 9

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 32 — Nome, número e silêncio | Rotina diária, horários e zonas de acesso da prisão | CRIAR |
| Missão 33 — A cama de cima | Relações e reputação entre detentos | EVOLUIR relações |
| Missão 34 — Visita cancelada | Visitas, mensagens e chamadas narrativas | CRIAR |
| Missão 35 — O rádio do corredor | Rádio, notícias e conteúdo contextual por capítulo | EVOLUIR mídia |
| Missão 36 — Um favor pequeno | Tarefas internas e favores com consequências | EVOLUIR |
| Missão 37 — A ala em disputa | Sistema de tensão de ambiente e escolhas de desescalada | CRIAR |
| Missão 38 — Papel carimbado | Audiências, processos ficcionais e consequências legais | CRIAR |
| Missão 39 — O homem da enfermaria | Saúde narrativa, atendimento e consequências de estado | CRIAR |
| Missão 40 — Visita de domingo | Memórias, diálogos condicionais e confiança familiar | EVOLUIR |
| Missão 41 — A noite comprida | Evento de crise com objetivos de proteção e segurança | EVOLUIR eventos |
| Missão 42 — Do lado de fora | Transição de capítulo, estado de procurado e risco de reconhecimento | EVOLUIR investigação |

### Capítulo 6 — A vida que quase deu certo

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 43 — Cidade estranha | Sistema de esconderijo narrativo, abrigo e recuperação de rotina | CRIAR |
| Missão 44 — A moça da banca | Conversas sociais e apresentação de personagens por contexto | EVOLUIR diálogos |
| Missão 45 — Duas marmitas | Encontros, agenda e escolhas de diálogo | CRIAR |
| Missão 46 — Voltar a entregar | Reativação do app de entregas e reputação profissional | EVOLUIR emprego |
| Missão 47 — Domingo de sol | Atividades de lazer: futebol, passeio, fotografia e praia | CRIAR |
| Missão 48 — O assunto que evitamos | Limites de relacionamento e confiança baseada em escolhas | EVOLUIR relações |
| Missão 49 — Um quarto para dois | Sistema de moradia, aluguel, mobília e decoração simples | CRIAR |
| Missão 50 — Um futuro no papel | Planos de vida, objetivos pessoais e agenda de longo prazo | EVOLUIR |

### Capítulo 7 — O sofá, a porta e a frase

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 51 — Anos depois | Sistema de passagem temporal e atualização de mundo | CRIAR |
| Missão 52 — A visita | Eventos narrativos por gatilho e diálogos de memória | EVOLUIR |
| Missão 53 — O bar depois da chuva | Sistema de bar, minigames sociais e conversas contextuais | CRIAR |
| Missão 54 — A última parcela | Contas recorrentes, perda de emprego e busca de trabalho | EVOLUIR economia/emprego |
| Missão 55 — Passagem comprada | Viagem entre regiões e seleção de destino | CRIAR |
| Missão 56 — Portão de embarque | Sistema de viagem, cenas de transição e inventário de viagem | EVOLUIR |

### Capítulo 8 — Do outro lado do mapa

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 57 — Outra língua, outra rua | Mapa/região da Colômbia, ambientação e NPCs locais | CRIAR |
| Missão 58 — Nando conhece alguém | Relações com NPCs de regiões diferentes | EVOLUIR |
| Missão 59 — O mercado das histórias | Mercado, comida, compras e colecionáveis culturais fictícios | CRIAR |
| Missão 60 — Quarto com vista | Trabalho temporário e economia por região | EVOLUIR |
| Missão 61 — Uma fotografia antiga | Álbum de fotos, pistas e coleções narrativas | CRIAR |
| Missão 62 — O nome de Jeremias | Dossiê de personagens e linha do tempo de pistas | CRIAR |
| Missão 63 — Volta sem resposta | Retorno de viagem e atualização de relações/notícias | EVOLUIR |

### Capítulo 9 — O que continuou sem você

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 64 — A casa que não era mais sua | Mundo persistente, mudanças de cenário por passagem do tempo | EVOLUIR |
| Missão 65 — O aniversário | Eventos familiares, NPCs com rotina e encontros contextuais | EVOLUIR |
| Missão 66 — A conversa de Maria | Cenas fora do protagonista e narrativa com ponto de vista alternado | CRIAR |
| Missão 67 — O homem no portão | Conversas de confronto, escolhas e estado de rivalidade | EVOLUIR |
| Missão 68 — A cidade escolheu assistir | Sistema de mídia, repercussão pública e organização de evento | EVOLUIR |

### Capítulo 10 — A maré leva

| Marco | Sistemas criados ou apresentados | Estado após a missão |
|---|---|---|
| Missão 69 — A praia acorda | Editor/organizador de evento, barracas, palco, público e atividades | CRIAR |
| Missão 70 — Antes da contagem | Verificação de consequências acumuladas e cenas condicionais | EVOLUIR |
| Missão 71 — Dez segundos | Evento público em crise, multidão reativa e interrupção de transmissão fictícia | EVOLUIR |
| Missão 72 — O mar não responde | Sistema de finais, epílogo reativo, créditos e estado pós-campanha | CRIAR |

## 4. Sistemas de veículos — especificação funcional

### 4.1 Combustível e postos
- Medidor por veículo e consumo arcade.
- Postos distribuídos por bairros e rodovias.
- Interação com bomba e menu de abastecimento.
- Preço por litro fictício e opção de completar tanque.
- Aviso de reserva e pane seca.
- Assistência/reboque com custo.
- Missões podem alterar preço ou disponibilidade temporariamente.

### 4.2 Garagem e propriedade
- Guardar e retirar veículos.
- Veículos favoritos.
- Estado de combustível e danos salvo.
- Limite de vagas por propriedade.
- Compra e venda em lojas fictícias.
- Personalização visual e melhorias arcade.
- Veículo abandonado não some imediatamente: usar regras claras de recuperação.

### 4.3 Roubo de moto — mecânica arcade abstrata
- Ação contextual disponível somente quando a situação do jogo permite.
- Animação curta de tentativa, com resultado determinado por estado de alerta, testemunhas e equipamento fictício.
- Não descrever métodos reais de destravar ou furtar veículos.
- Falha pode chamar atenção, disparar alarme ou aumentar investigação.
- O jogador pode desistir e sair da situação.
- Consequências: proprietário procura a moto, testemunhas fazem relatos, veículo pode ser reconhecido e a polícia pode investigar.

### 4.4 Alarme de moto
- Motos selecionadas possuem alarme como atributo de jogo.
- Estados: desligado, armado, disparado, silenciado por interação de jogo, danificado.
- O alarme pode chamar NPCs, atrair atenção e gerar evento de investigação.
- Interface visual/sonora clara; não usar frequências ou procedimentos reais.
- Melhorias de alarme são itens ficcionais de oficina.

### 4.5 Minigame fictício de partida/ligação direta
**Nome de interface:** “Sincronização”.
- Tela estilizada com símbolos, pulsos de luz e sequência de botões inventada.
- O jogador precisa repetir uma sequência curta ou pressionar no ritmo de um marcador.
- Dificuldade varia por veículo e nível de alerta.
- Falha aumenta o nível de atenção e pode disparar o alarme.
- Sucesso apenas muda o estado abstrato do veículo para “em funcionamento” dentro do jogo.
- Não usar fios, cores, terminais, peças, diagramas ou qualquer instrução que corresponda a um veículo real.
- Alternativa de acessibilidade: sequência simplificada, tempo ampliado e opção de reduzir efeitos visuais.

## 5. Sistema de armas — escopo de videogame

- Inventário por categorias fictícias e slots limitados.
- Equipar/guardar por roda de seleção simples.
- Animações genéricas e efeitos não gráficos.
- Recursos de jogo abstratos, recarga simplificada e balanceamento por classe.
- Armas não devem ter instruções, especificações técnicas reais, marcas/modelos ou tutorial de manuseio.
- O sistema deve permitir desescalada, fuga, diálogo ou rendição em missões apropriadas.
- Consequências: testemunhas, reputação, investigação, notícias, restrição de acesso a locais e impacto em relações.
- A disponibilidade é definida por missão e contexto narrativo, não por um catálogo realista.

## 6. Outros sistemas recomendados

### Mobilidade
- Chaves e propriedade de veículos.
- Trava e alarme abstratos.
- Danos visuais e mecânicos arcade.
- Oficina, reparo e guincho.
- Lavagem de veículos.
- Personalização de pintura, rodas e acessórios fictícios.
- Capacete como item cosmético/segurança arcade para motos.
- Multas fictícias e infrações de trânsito como consequência de jogo.
- Transporte público e táxi/app.

### Mundo vivo
- Ciclo dia/noite.
- Clima e calendário.
- Rotina de NPCs.
- Memória de NPCs sobre eventos importantes.
- Lojas com horário de funcionamento.
- Feiras e eventos que ocupam ruas.
- Obras e bloqueios temporários.
- Trânsito com incidentes leves.
- Animais urbanos e rurais.
- Rádio local e músicas originais.
- Notícias reativas.

### Vida do protagonista
- Fome e descanso opcionais e leves, sem punição excessiva.
- Moradia, aluguel, decoração e armazenamento.
- Roupas e aparência cosmética.
- Corte de cabelo/barbearia.
- Inventário pessoal e itens colecionáveis.
- Agenda, contatos e mensagens.
- Relacionamentos e convites.
- Empregos temporários e progressão profissional.
- Banco, carteira, contas e pagamentos fictícios.
- Documentos de personagem como elemento de roleplay, sem copiar dados reais.

### Atividades
- Futebol de várzea.
- Sinuca.
- Pesca arcade.
- Fotografia.
- Corridas em circuito fechado fictício.
- Encontros de motos e carros.
- Som automotivo com músicas originais/licenciadas.
- Eventos de São João, Carnaval e Réveillon.
- Feira gastronômica.
- Campeonato de manobras arcade em área designada.
- Missões de entrega com avaliação.
- Jogos de salão e desafios de habilidade.

### Consequências e narrativa
- Sistema de procurado por níveis abstratos.
- Investigação persistente por capítulos.
- Testemunhas e relatos.
- Notícias e rádio reativos.
- Reputação por bairro.
- Confiança individual de NPCs.
- Sistema de dívidas e favores.
- Sistema de facções como pressão territorial narrativa.
- Sistema jurídico e audiências fictícias.
- Finais condicionados por flags e escolhas.

## 7. Ordem recomendada de implementação técnica

1. Gerenciador de estados e salvamento.
2. Sistema de interação contextual.
3. Sistema de veículos e propriedade.
4. Combustível + postos.
5. Garagem + reparo + guincho.
6. Alarme abstrato + testemunhas + investigação.
7. Minigame fictício “Sincronização”.
8. Roubo de moto como evento arcade abstrato.
9. Inventário e sistema de armas abstrato.
10. Notícias, reputação e consequências.
11. Celular e aplicativos.
12. Empregos, economia e negócios.
13. Rotina de NPCs e eventos.
14. Sistemas de prisão, viagens e finais.

## 8. Critérios de aceite

Um sistema só pode ser marcado como concluído quando:
- Está implementado e acessível no jogo.
- Tem tutorial ou explicação curta.
- Funciona fora da missão que o apresentou, quando for permanente.
- Seu estado é salvo e restaurado.
- Tem feedback visual e sonoro.
- Tem consequências coerentes.
- Não bloqueia o progresso principal.
- Foi testado com teclado e toque.
- Foi testado em Android de entrada.
- Não regrediu sistemas anteriores.

## 9. Exemplo de separação entre missão e sistema

**Missão 11 apresenta combustível:** o jogador precisa abastecer para continuar a entrega.  
**Sistema permanente:** depois da missão, todos os veículos do mundo usam combustível e todos os postos funcionam.

**Missão 22 apresenta a tensão entre grupos:** o jogador conhece a pressão territorial.  
**Sistema permanente:** reputação de bairro e influência local passam a afetar diálogos, preços, convites e reações.

**Missão 30 apresenta alarme e resposta policial:** o jogador presencia uma crise.  
**Sistema permanente:** veículos podem ter alarme, testemunhas reagem e investigações persistem.

**Missão 42 apresenta a fuga como evento narrativo:** a história muda de fase.  
**Sistema permanente:** o estado de procurado e reconhecimento pode influenciar encontros, notícias e disponibilidade de serviços.

**Missão 47 apresenta atividades de lazer:** o jogador participa de futebol e fotografia.  
**Sistema permanente:** essas atividades ficam disponíveis em locais adequados do mapa.

## 10. Próxima entrega

A próxima etapa de desenvolvimento deve ser uma versão jogável pequena, não todos os sistemas de uma vez:
- Combustível e posto funcional.
- Garagem simples.
- Cutscene e diálogo da missão 01.
- Estrutura de desbloqueio persistente.
- Minigame abstrato de símbolos em protótipo isolado, sem ligação a procedimentos reais.

Depois validar no Android e expandir o restante.

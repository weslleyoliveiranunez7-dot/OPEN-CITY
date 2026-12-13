# OPEN CITY — Progresso

## Etapa 1 (v0.1) — protótipo — FEITO
- index.html único (Canvas puro): ruas, cruzamentos, calçadas, prédios, personagem 8 direções, câmera, colisões, joystick, iluminação

## Etapa 2 (v0.2) — cidade — FEITO (só sintaxe validada)
- Mapa expandido de 5x4 para 8x6 quarteirões (128x96 tiles)
- 5 bairros com nome, paleta, tipos de quarteirão e tinta de calçada próprios:
  CENTRO (prédios altos), VILA VERDE (casas com jardim, parques), ALTO BOSQUE (parques, praças, prédios claros),
  PORTO INDUSTRIAL (galpões, pátios de contêineres), JARDIM COMERCIAL (lojas, restaurantes/nomes, postos de combustível)
- Avenidas (vias 0,3,6 / 0,3) com faixas extras; ruas secundárias; becos de 24px entre prédios
- Praças com fonte e bancos, estacionamentos, postos de combustível (bombas e cobertura)
- Nome do bairro aparece no HUD e num aviso ao entrar
- Zoom ajustável mais amplo (0,4x a 2,2x), câmera suave

## Etapa 3 (v0.3) — personagem — FEITO
- Correr, atributos (HUD), interações, XP/nível

## Etapa 4 (v0.4) — veículos — FEITO
- Trânsito andando nas faixas (carros e motos), com curvas nos cruzamentos e freio
- Roubar/pegar carro e moto (motorista foge, -1 REP), dirigir e sair
- Grau: segurar GRAU/Shift na moto; acima de 0,9 solta faísca e vale 3x; passou do limite, cai
- Carros parados nas ruas viraram trânsito; os dos estacionamentos continuam

## Etapa 5 (v0.5) — NPCs e trânsito — FEITO
- 110 pedestres nas calçadas, atravessam na faixa com o sinal, desviam e caem se atropelados (-1 REP), dá para conversar
- Semáforos em todos os cruzamentos; o trânsito para no vermelho e para pedestres

## Testado
- Sintaxe do JS com node --check. NÃO testado por mim em navegador/celular real

## Limitações conhecidas
- Lojas/restaurantes/postos são visuais; entrar neles vem na v0.3 (interação)
- Avenidas têm a mesma largura das ruas, só marcações diferentes
- Sem minimapa (planejado para a interface, v0.9)

## Falta
- v0.6 economia · v0.7 missões
- v0.8 polícia/facções · v0.9 celular/HUD/menus · v1.0 progressão/ranking/save

## Para continuar em outra IA
Preservar o index.html, não remover recursos, avançar uma versão por vez e esperar autorização.

## v0.6 — visual
- HUD novo com minimapa e velocimetro, jogo na horizontal no celular, personagem mais lento.
- A etapa de economia/inventário passa a ser a próxima
- Corrigidas as manchas escuras na iluminação

## v0.7 — economia e inventário — FEITO
- Mochila (🎒 ou tecla I): lanche, água, remédio, energético, capacete, nitro
- Oficina: vender veículo, turbo e pintura; lojas e oficinas no minimapa

## Próximas
- v0.8 missões · v0.9 polícia/facções · v1.0 celular/menus, ranking e save

## v0.8 — missões — FEITO
- 📋 ou tecla M: entrega, corrida de 6 checkpoints e desafio de grau, com tempo e pagamento crescente
- Próxima: v0.9 polícia/facções

## v0.9 — polícia e facções — FEITO
- Procurado de 1 a 5 estrelas (roubo, atropelamento), viaturas, prisão com multa, fuga; pintura limpa a ficha
- Facções Tubarões (Porto Industrial) e Corujas (Alto Bosque): entrar dá +25% nas missões e a rival persegue
- Próxima: v1.0 celular/menus, ranking e salvamento

## v1.0 — menu, progressão, ranking e salvamento — FEITO
- Botão ☰ (ou tecla P): Mochila, Missões, Progressão, Ranking, Salvar agora, Novo jogo
- Salvamento automático (localStorage) a cada 8s e ao sair/minimizar; carrega ao abrir. Guarda atributos, mochila, missões, facção, posição, hora
- Progressão: títulos por nível (Novato → Lenda da cidade) e 8 conquistas
- Ranking local (top 5): pontos = nível×100 + missões×50 + dinheiro/10 + reputação×5; "Novo jogo" registra a pontuação antes de apagar
- Não salva: missão ativa, estrelas de procurado, veículo em uso
- Próximas: v1.1+ a definir (lojas interativas, avenidas mais largas)

## v1.1 — identidade brasileira — FEITO (só sintaxe validada)
- Bairros renomeados: CENTRO (prefeitura, fórum, hospital, delegacia, terminal, correios), VILA POPULAR (casas, escola, UBS, barbearia, igreja), ALTO DOS IPÊS (condomínios, colégio, clube), PERIFERIA INDUSTRIAL (galpões, feira, oficina), JARDIM COMERCIAL (comércio, restaurante, barbearia, feira)
- Nomes de ruas originais (Av. Brasil Novo, Rua do Cajueiro...), placas verdes nas calçadas e nome da rua no HUD
- Novos lugares com uso: BARBEARIA (corte, +XP), FEIRA e RESTAURANTE (comida), UBS e HOSPITAL (remédio/água); lugares públicos mostram em qual versão chegam
- Layout da cidade preservado (mesma semente) e saves da v1.0 continuam valendo

## Falta do Prompt 11
- Zona rural nos arredores (precisa ampliar o mapa) · condomínios com visual próprio · terminais com ônibus

## Regras já definidas para a v1.2
- CNH só se tira numa missão; pode ser perdida por prisão/multas e precisa ser refeita

## v1.2 — documentos e BRASIL DIGITAL — FEITO (só sintaxe validada)
- PREFEITURA agora atende: RG ($20), CPF ($10), Título (grátis, 16+), Reservista (grátis, 18+), Carteira de Trabalho ($15), Passaporte ($120, exige título), registro de veículos ($60, máx. 3)
- Cada documento tem número, emissão, situação e histórico; app BRASIL DIGITAL no menu ☰ lê esses dados reais
- CNH: só sai passando no EXAME DE DIREÇÃO (missão de 6 checkpoints, $80, 18+, exige RG e CPF)
- Perda da CNH: infrações (+2 pts) e prisão (+4 pts por estrela); 20 pts = SUSPENSA (curso de $200); prisão com 4+ estrelas = CASSADA (refazer o exame)
- Sem CNH: Corrida bloqueada e blitz ocasional ao dirigir
- Documentos entram no salvamento. Idade fixa do personagem: 22
## Falta (v1.3+): documentos ligados a empregos (CTPS), transporte público e propriedades

## v1.3 — empregos e carreiras — FEITO (só sintaxe validada)
- Menu ☰ → 💼 Trabalho (abra perto do local de trabalho): vagas, candidatura, iniciar turno, pedir demissão
- 11 profissões: Entregador, Motorista, Mecânico, Comerciante, Funcionário público, Professor, Médico, Jornalista, Empresário, Profissional de serviços, Agente institucional
- Cada uma tem requisitos (Carteira de Trabalho, CNH, Título, Reservista, nível, capital), salário por turno, jornada (8h ≈ 40-60s), experiência e 3 níveis (Júnior → Pleno aos 5 turnos → Sênior aos 15; salário +50% por nível)
- Turno: Entregador e Motorista precisam dirigir (CNH válida); as demais ficam perto do posto. Procurado ou prisão interrompe; perder a CNH cancela
- Contratação, saída e promoções entram no histórico da Carteira de Trabalho (BRASIL DIGITAL). Salário vai direto para o dinheiro; emprego e turnos entram no save
## Falta: demissão por justa causa, contratos variados (temporário/PJ), concursos e faculdade como requisito (hoje o nível faz esse papel)

## v1.4 — governo e política — FEITO (só sintaxe validada)
- Menu ☰ → 🏛️ Governo (ou Prefeitura → Governo e Orçamento): prefeito, aprovação com pesquisas, caixa, orçamento e últimos fatos
- Tudo fictício: partidos PNH, UPC e MTT; prefeitos/candidatos originais; Câmara com 9 vereadores
- Mês de governo a cada 75s: receita (nível, emprego) menos despesa por área; caixa negativo gera cortes e derruba a aprovação
- Orçamento em 5 áreas (nível 0-3) que mudam o mundo: Iluminação (alcance da luz dos postes), Transporte (volume de trânsito), Infraestrutura (menos dano nas quedas), Educação (+10% XP por nível), Eventos (XP em festas)
- Projetos de lei: a Câmara vota (maioria de 5/9); com Título o jogador pode apoiar ou protestar. Aprovados sobem o nível da área; "Corte geral" reduz tudo e dá caixa
- Eleição a cada 12 meses: campanha, debate, voto (exige Título, registrado no histórico do título) e doações; o eleito aplica sua linha de governo
- Governo entra no save
## Falta: vereadores como personagens, governo estadual/federal, secretarias e órgãos, jogador candidato, eventos reais ligados ao calendário (v1.6)

## v1.5 — instituições e justiça — FEITO (só sintaxe validada)
- Menu ☰ → ⚖️ Justiça: ficha (nada consta/condenações), processos, defesa, reintegração social e concursos
- Prisão agora abre um PROCESSO fictício (tipo por estrelas); audiência no mês seguinte (75s por mês); defesa pela Defensoria (grátis) ou advogado ($250, melhora a chance); reputação alta e ficha limpa ajudam, reincidência piora
- Sentença: absolvido, ou multa + serviço comunitário (1-3★: 2 turnos por estrela, em prefeitura/UBS/escola/hospital via ☰ Trabalho), ou reclusão na PENITENCIÁRIA (4-5★: 15s por estrela, personagem fica retido)
- Reintegração social ($100) limpa a ficha depois da pena; ficha suja bloqueia carreiras públicas
- 8 carreiras públicas por concurso ($50, chance sobe com o nível): Polícia Militar, Polícia Civil, Polícia Federal, PRF, Polícia Penal, Bombeiros, Justiça (servidor) e Defensoria, cada uma com hierarquia de 3 postos, plantões pagos e promoção
- Processo administrativo: servidor com reputação negativa ou condenação recebe advertência ou exoneração
- Novos prédios: BOMBEIROS (Centro) e PENITENCIÁRIA (Periferia). Eventos entram no histórico do RG e da Carteira de Trabalho; justiça entra no save
- Só simulação de jogo, sem operações reais
## Falta: confrontos/ações das polícias como atividades, júri e recursos, defesa de terceiros (Defensoria ativa), Bombeiros em emergências (v1.8)

## v1.6 - calendário e eventos - FEITO (só sintaxe validada)
- Calendário real no jogo: dia, mês, ano (começa em 01/01/2026) e dia da semana verdadeiros, com ano bissexto. 1 dia de jogo = 2,5s e 1 mês = 28-31 dias (≈70-77s). Data no HUD (abaixo do minimapa)
- Menu ☰ → 📅 Calendário: data por extenso, eventos de hoje com efeitos, próximos 6 eventos (com tempo estimado) e eventos recentes
- 21 eventos: feriados nacionais (Confraternização, Sexta-feira Santa, Tiradentes, Trabalhador, Independência, Aparecida/Crianças, Finados, República, Consciência Negra, Natal), festas (Réveillon, Carnaval, Páscoa, Festas Juninas, Semana da Pátria, Black Friday, Semana do Natal), datas (Dia das Mães e dos Pais) e campanhas (Outubro Rosa, Novembro Azul). Carnaval e Páscoa são calculados pela data real da Páscoa de cada ano; Mães, Pais e Black Friday pelo dia da semana
- Efeitos de jogo: festas dão XP extra (cresce com o nível de Eventos do orçamento); Black Friday e Natal pagam mais nas missões; promoções nas lojas (comida, saúde, shopping); feriado nacional fecha Prefeitura, Fórum, escolas e Correios por 1 dia e paga ADICIONAL DE FERIADO a quem está em turno
- 13º salário em 20/12 (3 salários de turno, só com emprego); datas dos documentos, processos e fatos do governo/justiça agora usam a data do jogo (ex.: audiência em mar/2027). Registros antigos mantêm o texto de antes
- Salvamento compatível: saves da v1.5 continuam valendo (começam em 01/01 do mês salvo)
- Preservado: eleição a cada 12 meses (campanha em dezembro, apuração em janeiro) e tudo da v1.0 a v1.5
## v1.6 (parte 2) - cultura e eventos regionais (Prompt 16) - FEITO (só sintaxe validada)
- Novos eventos no calendário: Festa de bairro, Semana de cultura e apresentações, Campeonato da Cidade (futebol), Encontro de carros, Festival gastronômico, Festival de música (somam-se a Carnaval, Festas Juninas/São João e Réveillon)
- Menu ☰ → 🎭 Cultura: eventos de agora, programação, público estimado (nível, reputação, orçamento de Eventos, paredão), Participar (XP, dinheiro e reputação, 1 vez por evento/ano) e Montar barraca de comerciante ($50, faturamento ligado ao público)
- Paredão: cor, porte (4 níveis), reputação própria, organizar evento (bombam em festa, vizinhança reclama fora de festa) e som original sintetizado no navegador (sem direitos autorais); chip no HUD quando ligado
- Efeito temporário na cidade: XP, promoções e pagamento de missões (ver parte 1)
## Falta do Prompt 16: feira livre semanal, torcida/jogos de futebol jogáveis, comportamento visual da cidade em festa (decoração, mais pedestres), palco e programação de shows, ritmos regionais no áudio, paredão desenhado no mapa
## v1.7 - vida social (Prompt 17) - FEITO (só sintaxe validada)
- Menu ☰ → 👥 Vida social: 10 pessoas fictícias (família, vizinhos e amigos) com nome, profissão, interesses, aniversário e rotina que muda com o dia da semana real do calendário
- Relação por afinidade (0-100): Conhecido, Amigo, Amigo próximo, Parceiro de rolê. Conversar (1x por dia), convidar para festa (só em evento de festa) e dar presente
- Acontecimentos sem missão: convites aleatórios (churrasco, jogo de várzea, roda de samba, ajuda com compras) e aniversários, com prazo; aceitar dá XP, dinheiro e reputação, recusar custa afinidade
- Time do coração (Cajueiro FC, União do Porto, Ipês Atlético) com ida ao jogo no Campeonato da Cidade; 3 grupos comunitários com encontro mensal
- Tudo entra no save (G.soc). Sem namoro ou conteúdo explícito
## Falta do Prompt 17: clubes com sede, famílias com casa visitável, NPCs vistos andando com rotina real no mapa, conversas ramificadas, festas organizadas pelo jogador
## v1.8 - serviços públicos (Prompt 18) - FEITO (só sintaxe validada)
- Menu ☰ → 🏥 Serviços públicos: Saúde, Educação, Transporte, Assistência social e Zeladoria 156, cada um exigindo estar perto do local
- Saúde: consulta grátis na UBS/hospital (1x/dia, vida 100%); campanhas Outubro Rosa/Novembro Azul dão XP
- Educação: Fundamental (4 aulas), Médio (6) e Superior (10, nível 5, matrícula $50); 1 aula por dia útil com escola aberta (calendário e feriados); +10% de salário por nível e registro no RG digital
- Transporte: no TERMINAL, viagem de ônibus ($5; grátis com Transporte nível 2) até prefeitura, hospital, UBS, colégio, bombeiros ou fórum
- Assistência: auxílio municipal de $150 por mês para quem tem menos de $200. Zeladoria 156: pedidos (precisa de CPF) que podem subir o orçamento de uma área
- Emergências aleatórias: incêndio (Bombeiros), alagamento (Defesa Civil, mais comum de dezembro a março) e mal súbito (SAMU). Chip no HUD com direção, distância e tempo (45s); chegar perto paga e dá reputação (dobro para Bombeiro empregado), ignorar derruba a aprovação do prefeito
- Tudo entra no save (G.sv)
## Falta do Prompt 18: universidade como prédio próprio, ambulância/viaturas indo ao local, ônibus visíveis nas ruas, Defesa Civil com alertas de chuva, escola com matrícula formal para o personagem
## v1.9 - celular (Prompt 19) - FEITO (só sintaxe validada)
- Menu ☰ → 📱 Celular com 11 apps que leem o estado real do jogo (nenhuma tela decorativa): BRASIL DIGITAL, Banco, Carteira de Trabalho, CNH, Mapa, Transporte, Notícias, Contatos, Agenda, Empregos e Serviços municipais
- Banco: saldo, patrimônio (saldo + veículos registrados), salário do emprego atual, caixa da prefeitura e extrato automático das últimas 8 movimentações (G.ph.ext, entra no save)
- Carteira de Trabalho e CNH abrem os documentos reais; Mapa mostra bairro, rua, lugares públicos mais próximos (distância e direção) e emergência ativa
- Transporte: tarifa, nível do orçamento, terminal mais próximo, CNH e viagem de ônibus. Notícias: prefeito, aprovação, eventos do dia, chuvas (dez-mar), polícia, emergências e fatos do governo/justiça
- Contatos: as 10 pessoas da vida social com afinidade (abre a conversa). Agenda: convites, audiências, serviço comunitário, eleição, projeto na Câmara, 13º, pedidos 156, aulas e próximos eventos. Empregos: todas as profissões com requisitos que faltam. Serviços municipais: atalho para serviços, governo e justiça
## Falta do Prompt 19: botão dedicado do celular no HUD, notificações, mapa visual com marcadores, mensagens/ligações, Pix e transferências, app de propriedades
## v2.0 - integração geral (Prompt 20) - FEITO (testado em ambiente simulado, NÃO em navegador/celular real)
- Teste de integração (Node, DOM simulado): 1 ano de jogo (370 dias) sem erro, 34 telas/menus abrindo, datas e feriados (Páscoa 2026/2027, Carnaval, Tiradentes, Black Friday), salário x escolaridade, XP x evento, promoções, loja fechada em feriado, turno pagando salário, emergência atendida, processo com ano do jogo, save atual e save antigo (v1.5) carregando com valores padrão
- BUG GRAVE CORRIGIDO: o mapa tem semente fixa e não gerava PREFEITURA, HOSPITAL, TERMINAL, ESCOLA, UBS, CORREIOS, BARBEARIA, RESTAURANTE, FEIRA nem IGREJA, o que bloqueava documentos, empregos e serviços. Agora esses lugares são garantidos (só renomeia prédios; o layout não muda)
- Duplicação removida do menu ☰: BRASIL DIGITAL, Governo, Justiça, Vida social e Serviços públicos agora ficam só no Celular (nenhum recurso foi apagado). Textos dos prédios públicos atualizados com o caminho real
- Conexões verificadas: documentos x emprego (CTPS, CNH, Título) · emprego x economia (salário, escolaridade, 13º, adicional de feriado) · governo x infraestrutura (orçamento muda luz, trânsito, quedas, XP; 156 e emergências mexem no orçamento e na aprovação) · eventos x calendário (efeitos, feriados fecham repartições, escola) · instituições x cidade (prédios, justiça, Bombeiros) · NPCs x vida social (afinidade, aniversários, convites) · celular x sistemas (11 apps com dados reais)
- NÃO conectado ainda: propriedades x patrimônio (não existem imóveis; patrimônio só soma saldo e veículos), NPCs andando no mapa com a rotina, ônibus e viaturas visíveis, cidade decorada em festa, governo estadual/federal
## Próxima: v2.1 a definir. Prioridades: teste em celular real, propriedades e moradia, NPCs com rotina no mapa, estética das festas, governo estadual/federal
## Pendências antigas: propriedades, ônibus, matrículas, Bombeiros em emergências, idade fixa em 22
## Roteiro oficial (documento de prompts): v1.1=P11 identidade · v1.2=P12 documentos · v1.3=P13 empregos · v1.4=P14 governo · v1.5=P15 justiça · v1.6=P16 cultura · v1.7=P17 vida social · v1.8=P18 serviços públicos · v1.9=P19 celular/BRASIL DIGITAL · v2.0=P20 integração e relatório final

## v2.1 - experiência, mapa, menu e abertura - FEITO (só sintaxe e teste simulado; NÃO testado em celular real)
- Direção por botões: ◀ ▶, ACELERAR, FREIO e GRAU (só moto). Sem joystick ao dirigir. Teclado: WASD/setas, Espaço = grau
- Velocidade menor (moto 280, carro 240) e ajustável em Opções
- Textos fora do centro: avisos, missão e turno numa faixa pequena embaixo; GRAU junto do velocímetro; aviso de bairro removido
- Mapa 5x maior (320x192 tiles): cidade no canto + rodovias retas vazias (horizontais e verticais) com marcos, faixas e minimapa
- Mais leve: menos pedestres (64) e trânsito, vinheta em cache, iluminação e qualidade ajustáveis
- Menu de pausa (☰) em estilo GTA: abas JOGO e AJUSTES (qualidade, luz, tráfego, velocidade, botões, câmera, avisos, minimapa). Ajustes salvos em localStorage (opencity_cfg)
- Abertura: tela de carregamento estilo GTA (5 cenas em SVG gerado no código, cartões, barra, dicas) e menu inicial: Novo jogo (confirma se há save), Continuar, Opções. Nada é salvo antes de escolher
## Próxima: testar em celular real; propriedades e moradia, NPCs com rotina no mapa, ônibus e viaturas visíveis, governo estadual/federal


## v2.2 — documento mestre narrativo e produção — DOCUMENTAÇÃO
- Criado roteiro de campanha com 10 capítulos e 72 missões principais.
- Criada direção detalhada da missão 01, com storyboard, gameplay, cutscenes, diálogos, câmera, animação e áudio.
- Criados 14 flashbacks independentes e 24 cadeias de missões secundárias.
- Criados plano de produção, arquitetura recomendada e checklist de testes.
- IMPORTANTE: v2.2 atualiza documentação; a campanha ainda não está implementada no index.html.
- Próxima etapa recomendada: v2.3 sistema de missões narrativas e vertical slice da missão 01.


## v2.3 — matriz de sistemas e desbloqueios — DOCUMENTAÇÃO
- Associados sistemas permanentes às missões dos 10 capítulos.
- Planejados combustível/postos, garagem, manutenção, alarme, roubo de moto abstrato e minigame fictício de sincronização.
- Planejado sistema de armas abstrato de videogame e outros sistemas de mundo aberto.
- Definida ordem de implementação e critérios de aceite.
- IMPORTANTE: documentação atualizada; mecânicas ainda não implementadas no index.html.


OPEN CITY v2.4 — DOCUMENTAÇÃO ADICIONADA
- Paredão automotivo instalável e portátil.
- MP3 local selecionado pelo jogador no celular.
- Encontros automotivos e sistemas complementares.
- Roteiro de implementação Claude dividido em etapas.
- Planejamento apenas; implementação ainda depende das etapas de desenvolvimento.


## v5.1 — HUD, menu e Concessionária de motos — FEITO (testado em navegador headless; NÃO testado em celular real)
- Concessionária com 6 motos (Pop 110, Biz 125, CG 160, Sahara 300, CB 500, África Twin 1100), cada uma com velocidade/aceleração/controle/grau/consumo próprios; test-drive de 60s; compra; salvas até 6 motos
- HUD novo (barras com números, velocímetro em arco), menu de pausa em grade, item Garagem (chamar moto por $25)
- Backup: index-v5.0.bak.html · detalhes em CHANGELOG-v5.1.md


## v5.2 — Sistema de armas (abstrato) — FEITO (headless; NÃO testado em celular real)
- Arsenal no menu, 6 armas fictícias, pente/recarga/munição por classe, 4 slots de acessórios, ruído e reputação. Detalhes: CHANGELOG-v5.2.md · Backup: index-v5.1.bak.html
- v5.2b: compras de armas movidas para o prédio ARMARIA (menu só gerencia).

## v5.3 — Modo 3D (WebGL próprio) — FEITO (headless; NÃO testado em celular real)
- Visão 3D padrão, alternável em Ajustes; detalhes em CHANGELOG-v5.3.md · Backup: index-v5.2.bak.html

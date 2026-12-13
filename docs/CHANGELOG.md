# OPEN CITY - Histórico de versões (mais nova primeiro)

# v6.27
- MOLEJO DO GRAU: suspensão e corpo do piloto com molas amortecidas. Pausa → aba MOLEJO, com 23 barras e presets (Pegal, Suave, Solto, Radical, Seco, Original). Ajustes: Intensidade, Firmeza da mola, Arrancada, Amortecimento, Curvas, Buracos e pouso, Tronco campanha, Cabeça balança, Balanço, Molejo do grau, Ginga, Ritmo da ginga, Resposta do corpo, Rapidez na inclinação, Tronco deita na curva, Quadro gira na curva, Bunda pra dentro, Rapidez da pose, Peito no tanque; extras: cabeça olha a curva, joelho abre, som da suspensão, vibração.
- Buracos, bueiros e remendos que já eram desenhados no asfalto agora dão pancada de verdade; pouso do grau também (som, vibração, faíscas).
- Peito no tanque: tecla T ou botão ⬇ (também deita sozinho em alta velocidade com o acelerador).
- Só visual/sensação: física de dirigir e pontuação do grau não mudaram. Câmera em 1ª pessoa também balança. Testado em Chromium headless (sem erros); NÃO testado em celular real.

---


# v6.14
- Bug da praia corrigido: os pontos da história na praia (ex.: "Encontre o Léo na praia", "Vá à praia", "Combine o encontro na praia", "Silêncio na areia") estavam dentro do MAR, então era impossível chegar e, a pé, o jogo te mandava de volta ao início. Agora qualquer ponto que caia no mar vai para a areia mais próxima, em terra firme.
- Missões livres reestruturadas: o relógio só corre quando dá para cumprir (veículo na corrida e no exame, moto no grau); sem isso a missão cancela sozinha em 4 minutos. Tempo da corrida calculado pela distância dos checkpoints. Entrega paga conforme a distância. Bônus pelo tempo que sobrar. O texto mostra a distância até o próximo ponto em metros, e o grau avisa para subir numa moto e segurar GRAU. Lista de missões explica o que cada uma exige.
- Testado: sintaxe e cálculo do ponto da praia em Node (cai em terra). NAO testado em navegador/celular real.

---

# v6.13
- PWA: o jogo agora pode ser instalado como aplicativo (ícone na tela inicial, tela cheia, funciona offline depois da primeira abertura). Arquivos novos: manifest.json, sw.js e pasta img/. Em AJUSTES há o botão "Instalar o OPEN CITY". Precisa abrir por https (GitHub Pages serve).
- Modo 2D removido das opções: o jogo roda sempre em 3D. O 2D só continua por trás como reserva se o aparelho não tiver WebGL e no passeio inicial pela cidade.
- Menu novo: logo do OPEN CITY no topo, fundo com a capa, cartões em grade.
- Opções reorganizadas em grupos (Gráficos, Câmera, Jogo, Som, Interface) com botões de escolha direta, sem precisar tocar várias vezes. Novas: Mostrar FPS, Sensibilidade do arrasto da câmera, Câmera volta sozinha, Volume do motor, Tela cheia, Restaurar padrões.
- Tela inicial: logo e capa do jogo no lugar do texto e das miniaturas.
- Testado: só sintaxe (node --check). NAO testado em navegador/celular real.

---

# v6.12
- Moto: o grau não começa mais sozinho ao acelerar. Só empina com o botão GRAU (ou Espaço) e, ao soltar, a moto desce.
- Câmera: arraste o dedo na tela para mexer a câmera. No 3D ela gira em volta do personagem (arrastar para os lados) e sobe/desce (arrastar para cima/baixo); no 2D ela desloca o mapa. Volta sozinha ao soltar. A direção do joystick e o minimapa acompanham a câmera. Em pé, use o lado direito da tela (o esquerdo é o joystick).
- Som do motor refeito (carro e moto): harmônicos mais encorpados, distorção suave, ruído de admissão que sobe com o acelerador, ronco de marcha lenta e queda ao trocar de marcha.
- Mapa: chão com rachaduras e manchas no asfalto, juntas nas calçadas e praças, grama com folhas e florzinhas. No 3D os prédios têm janelas variadas, algumas acesas, e o térreo sem janela.
- Personagens: 2D com tênis, mangas, orelhas e brilho no cabelo; 3D com orelhas, colarinho e fivela de cinto.
- Organização do zip: removidos os 14 backups index-v*.bak.html e os changelogs soltos; documentos agora em docs/ e histórico unificado em docs/CHANGELOG.md.
- Testado: só sintaxe (node --check). NÃO testado em navegador/celular real.

---

# v6.11
- Correção das cenas pretas: as cenas "escuras" (abertura da 1ª missão, discussão no escritório, notícia final, "Do Lado de Fora" e introduções de capítulo) pintavam a tela inteira de preto sólido e só o texto aparecia. Agora o fundo é um escurecimento em degradê: a cidade, os atores, a câmera e as barras de cinema ficam visíveis.
- As escolhas (botões de decisão) não herdam mais o fundo da fala anterior.
- Polimento dos diálogos: entrada suave, sombra, nome vazio escondido nas falas de narração, respeito à área segura do celular, Enter/Espaço avança a fala no computador.
- Tela inicial mostra a versão correta (v6.11).
- Personagens de verdade nas missões: quem fala agora aparece em 3D na cena (Afonso, Léo, Tavares, Dona Celina, Bia, clientes, testemunhas etc.), com nome acima da cabeça. Antes só aparecia o texto, porque os atores eram desenhados só no modo 2D.
- Câmera de cinema nos diálogos: plano lateral entre o Davi e quem fala, alternando o lado a cada fala, desviando de prédios, postes e árvores. Barras de cinema, e o HUD (velocímetro, objetivo, botões) some durante as cenas.
- Personagens ficam parados nos pontos das missões antes da conversa (Léo no começo, Afonso no escritório, Tavares na casa, Léo na praia etc.).
- Cena do acidente refeita: o carro de serviço freia cantando pneu, a criança atravessa atrás da bola e cai, a tela fica cinza, a criança chora, a responsável corre até ela e o Léo desce do carro. Depois o Davi anda pelo local e ouve as testemunhas, agora visíveis no mundo, junto com a criança e a responsável (choro ao chegar perto).
- Briga no escritório: o Afonso cai no chão, com impacto e tremor de tela.
- Tremor, zoom e filtro das cenas agora também afetam o mundo 3D.
- Depuração: abrir a página com #oc-debug na URL expõe window.__oc (só para testes).

---

# v6.10
- HUD estilo GTA: minimapa e barras (vida/fôlego) à esquerda, dinheiro/nível/estrelas à direita, objetivo como legenda embaixo. Removidos painel, botões de zoom/missões/mochila (ficam no ☰) e botão da história.
- Mensagens: só as importantes aparecem; emergências aleatórias bem mais raras.
- 1ª missão começa sozinha ao entrar; menus bloqueados até terminar. Depois: animação com locais da cidade e música, e o jogo é liberado.
- História por marcadores amarelos (!) no mapa: chegue neles para iniciar o próximo capítulo.
- Correção: túnel de 2 km e filtro de mensagens agora ficam dentro do escopo do jogo.

---

# v6.5
- Manobras durante o grau: Z = dois pés no banco (pontos x1.6), B = deitar na moto (pontos x2.2). No celular aparecem dois botões (🦶 e 🛏) acima do GRAU enquanto a moto empina. Toque de novo (ou pouse) para sentar.
- Piloto 3D refeito: corpo completo com capacete, jaqueta, calça e tênis; transição suave entre sentado, em pé no banco e deitado. Vista de cima (2D) também mostra as manobras.
- Controle do grau pelo acelerador e freio: o acelerador (analógico) sobe a moto e o freio abaixa. Manobras deixam o equilíbrio mais difícil (pés: -0.12, deitado: -0.20).
- Curvar no grau: a moto faz mais curva e inclina mais para o lado enquanto empina.
- Movimento da mão ao acelerar: a mão direita gira o acelerador (punho, cotovelo e marcador vermelho) e, ao frear, a mão puxa a alavanca.
- HUD do grau mostra a manobra atual e a dica ACEL sobe / FREIO desce.

---

# v6.4
- Novos modelos humanos 3D (estilo Grau 2) para o personagem, NPCs e pedestres: cabeça com rosto (olhos, sobrancelhas, nariz, boca, orelhas), pescoço, tronco com ombros, braços articulados (ombro, cotovelo, mão), pernas com joelho, cinto e tênis.
- Personagem do jogador: pele morena, cabelo dread com repartido, barba, tênis branco. Roupas e camisas de time continuam funcionando.
- NPCs e pedestres com aparência própria: 7 tons de pele, vários cabelos (curto, degradê, dread, cacheado, black, longo, coque, rabo de cavalo, careca, boné), barba, altura e porte diferentes; homens e mulheres.
- Animação: andar com balanço contrário de braços e pernas e joelho dobrando; parado fica relaxado; com arma, os braços apontam para frente; caído fica deitado.
- Desempenho: modelo completo só até ~190 de distância, simplificado até ~400 e básico (4 caixas) mais longe.
- Moto do início movida um tile para a rua (v6.3 fix).

---

# v6.3
- Molejo (suspensão) da moto: mola suave na inclinação, balanço de um lado para o outro (sobe leve e sacode no grau), afundada ao frear, agachada ao acelerar e vibração em velocidade. Pousar do grau faz a moto "quicar". Na 1ª pessoa a câmera balança junto.
- Subida do grau mais leve e gradual (acelerador menos agressivo).

---

# v6.2
- GRAU pelo acelerador e freio: segurar o acelerador em 1ª/2ª marcha levanta a roda (motos leves), acelerador sustenta/sobe, soltar baixa devagar, FREIO baixa rápido. O botão GRAU continua como "tranco" inicial.
- Mão no acelerador: a mão direita gira o punho ao acelerar e aperta a manete ao frear (visível em 3D e na 1ª pessoa, com antebraços).
- Motos do trânsito agora têm piloto no 3D (antes pareciam andar sozinhas).
- Roubo de carro/moto: o motorista/piloto é puxado, arremessado para o lado, cai no chão e depois foge; você fica ~0,5s agarrando o veículo. Também desenhado no 3D.

---

# v6.1
- Bicicletas detalhadas e 3 modelos: Urbana Aro 26 ($120, cestinha, paralamas, farol, campainha, bagageiro, descanso), Bike de Estrada Speed ($260, guidão curvo, rápida) e Mountain Bike Aro 29 ($190, suspensão, freio a disco, pneu largo). Quadro, pedais, coroa, corrente, selim e refletores.

---

# v6.0
- BICICLETA: "Bicicleta Urbana Aro 26" na Concessionária ($120). Sem gasolina, leve, fácil de empinar; funciona com garagem, test-drive, 1ª pessoa (F) e 3D.
- CAMISAS DE TIMES: Loja de Roupas → Camisetas → "⚽ Camisas de times" ($60 cada, 10 times por cor/listras). Aparecem no jogador em 2D e 3D e ficam salvas.

---

# v5.9
- MONTAGEM DE MOTO (Concessionária → "Montar sua moto" ou Oficina em cima de uma moto): troque FRENTE, TANQUE e TRASEIRA entre modelos reais; cor do corpo e do tanque; stats e preço mudam com as peças; test-drive e compra (salva na garagem).
- Modelos reais em 3D, mais detalhados (garfo, carenagem, tanque, escapamento, rodas por modelo): Honda Pop 110i, Biz 125, CG 160 Titan, XRE 300 Sahara, CB 500F, CRF 1100L Africa Twin + novos Yamaha Fazer FZ25 e Kawasaki Ninja 400.
- Visão em 1ª pessoa ao pilotar moto (tecla F ou botão 👁, precisa do modo 3D) e "visão do piloto" na tela de montagem.

---

# v5.8
- Campo de futebol e haras de vaquejada (leste).
- Mapa geral (toque no minimapa ou N), destino por toque e rota amarela pelas ruas.
- Ícones vetoriais por tipo de lugar no minimapa e no mapa geral; tocar no ícone marca o destino.
- Mapa em formato de ilha com estradas curvas, morros, favelas, bandeiras, arraiá e capoeira.
- No máximo 3 lugares de cada tipo.
- Blitz aleatórias (parar para consulta ou fugir) e painel de despiste (favela esconde mais rápido).

---

# CHANGELOG v5.7 — Portas e lojas por dentro
- Triângulo amarelo (2D/3D) nas portas das lojas; entrada automática ao chegar perto (a pé, sem procurado).
- Interior com funcionário, estantes e saída: lojas gerais, armaria, concessionária de motos, LOJA DE ROUPAS e AUTOMÓVEIS.
- Roupas: 6 camisetas + 5 calças, visíveis no personagem. Carros: 4 modelos, spawn na porta, salvos.
- Backup: index-v5.6.bak.html

---

# CHANGELOG v5.3 — Modo 3D

- **Visão 3D (padrão)**: renderizador WebGL próprio, sem bibliotecas (funciona offline). Câmera elevada atrás do jogador; os **controles continuam iguais** (joystick/botões/teclado, direção relativa ao norte do mapa).
- Prédios extrudados com altura variada, janelas, beiral e telhado; veículos (carro com rodas e cabine, moto, viatura com giroflex), pedestres e NPCs em blocos, árvores, postes, coberturas de posto, balas e clarão do tiro.
- Chão (ruas, faixas, calçadas, praças) reaproveita o desenho 2D como textura, atualizada ao andar. Neblina de distância.
- Letreiros dos prédios flutuando (Concessionária ciano, Armaria vermelha), marcador de missão em anel + seta, joystick e vinheta por cima.
- **Ajustes → Visão (2D/3D)** alterna; se o WebGL falhar, volta sozinho ao 2D. O modo 2D segue intacto.
- Não incluído ainda: iluminação noturna/luzes de poste no 3D, giro da câmera, interiores. Objetos pequenos (bancos, barracas, bombas) aparecem só desenhados no chão.
- Backup: `index-v5.2.bak.html`. Testado em Chromium headless (software, ~12 fps, sem erros). NÃO testado em celular real; desempenho em aparelho real é o ponto a verificar.

---

# CHANGELOG v5.2 — Sistema de armas (abstrato, estilo videogame)

- **ARMARIA**: prédio garantido no mapa (um comercial duplicado, longe da Concessionária, é renomeado). Marcador vermelho no minimapa e entrada em Celular → Mapa. Na porta: comprar armas, acessórios e munição.
- **Meu arsenal** no menu ☰: só equipar e ver; comprar/montar exige ir à ARMARIA. Disponibilidade por missão fica para a próxima etapa.
- **6 armas fictícias**: Pulso-9 (pistola), Rajada (submetralhadora, automática), Trovão (escopeta, 6 projéteis), Alcance (fuzil, automático), Vigia (precisão), Faísca (choque não letal, atordoa 5 s, sem perda de reputação).
- **Pente**: capacidade por arma, recarga com tempo, reserva de munição por classe (Leve, Cartucho, Médio, Longo, Carga).
- **Acessórios** (um por slot, remover por clique): Mira (ponto, lunete), Cano (abafador, compensador), Pente (estendido, rápido), Cabo (empunhadura). Mudam dispersão, alcance, ruído, capacidade e tempo de recarga; há incompatibilidades por arma.
- **Ruído**: tiro faz pedestres próximos fugirem; abafador reduz. Acertar civil: atordoa e -1 reputação (exceto Faísca).
- **Controles**: J / botão 🔫 atira (segurar nas automáticas) · R / ↻ recarrega · Q / ⇄ troca. Não atira dirigindo ou com painel aberto. Projéteis param em construções.
- Salvo no save (`ARM`); saves antigos continuam funcionando. Backup: `index-v5.1.bak.html`.
- Testado em Chromium headless (sem erros de console). NÃO testado em celular real: posição dos botões 🔫/↻/⇄ pode precisar de ajuste.

---

# CHANGELOG v5.1 — HUD, menu e Concessionária de motos

## Concessionária (nova)
- Prédio **CONCESSIONÁRIA** garantido no mapa (um prédio comercial duplicado perto do início é renomeado; o layout não muda). Marcador ciano no minimapa e entrada em Celular → Mapa.
- Vitrine na calçada com 4 motos e letreiro "MOTOS".
- Tela da concessionária: lista de modelos, prévia que gira (arraste), botão EMPINAR, 6 cores, barras de atributos, TEST-DRIVE grátis de 60 s e COMPRAR.
- 6 modelos: Pop 110 ($400), Biz 125 ($650), CG 160 ($950), Sahara 300 ($1900), CB 500 ($2800), África Twin 1100 ($4200).
- Cada modelo tem velocidade máxima, aceleração, freio, controle (curva), facilidade de empinar (grau) e consumo próprios. Máxima: 68 / 75 / 90 / 105 / 118 / 132 km/h (turbo e nitro somam).
- Motos compradas ficam salvas (até 6), com cor, posição, combustível e turbo. Vendas na Oficina devolvem 60% do preço.
- Motos do trânsito e estacionadas agora aparecem em modelos populares (Pop, Biz, CG); Sahara, CB e África só na concessionária.

## HUD e menu
- Painel do jogador: barras com números (vida, energia, XP), título e reputação.
- Velocímetro novo: mostrador em arco (verde/laranja/vermelho), km/h grande, nome do modelo, combustível, contagem do test-drive; barra de GRAU preservada.
- Menu de pausa em grade de ícones, botão CONTINUAR em destaque, cartão lateral com vida/energia/XP, motos próprias e data.
- Novo item **Garagem**: lista as motos próprias (distância, combustível) e chama uma até você por $25.

## Preservado
Nada foi removido. Backup da versão anterior: `index-v5.0.bak.html`.

## Testes (navegador headless, Chromium)
Sem erros de console; compra, pilotagem (África a 130 km/h), test-drive expirando e devolvendo a moto, salvar/recarregar motos próprias, menu e garagem. NÃO testado em Android real.

---

# CHANGELOG v2.4

- Adicionada especificação completa de paredão automotivo.
- Adicionado transporte e encaixe de paredão portátil em veículos compatíveis.
- Adicionada importação e reprodução local de MP3 selecionado pelo jogador.
- Definidas regras de privacidade: sem varredura do aparelho e sem upload de músicas.
- Adicionados requisitos de biblioteca, fila, playlists, áudio e recuperação de arquivos.
- Adicionados encontros automotivos, eventos de som estilizados, fotografia e reputação.
- Criado roteiro de execução para Claude em 10 etapas.
- Criado banco ampliado de sistemas adicionais.
- Mantidos os documentos e o protótipo da v2.3.
- `index.html` preservado byte a byte; nenhuma mecânica foi declarada implementada.

---

# CHANGELOG — OPEN CITY v2.3

## Adicionado
- Matriz de criação/desbloqueio/evolução de sistemas associada às 72 missões.
- Sistemas permanentes de combustível, postos, garagem, reparo e guincho.
- Planejamento de roubo de moto e alarme como mecânicas abstratas de jogo.
- Minigame fictício de sincronização com símbolos/ritmo, sem correspondência com ligação elétrica real.
- Sistema de armas abstrato, sem especificações ou instruções reais.
- Sistemas adicionais de mundo vivo, vida civil, atividades e consequências.
- Ordem de implementação técnica e critérios de aceite.

## Preservado
- História e campanha v2.2.
- Storyboard da missão 01.
- `index.html` e relatórios anteriores.

## Estado
- v2.3 é atualização de planejamento. Os sistemas ainda precisam ser programados e testados no jogo.

---

# CHANGELOG — OPEN CITY v2.2

## Adicionado
- Direção narrativa inspirada na variedade cinematográfica de jogos de mundo aberto e no drama social/trágico de Faroeste Caboclo, sem copiar a obra.
- Cidade fictícia Santa Aurora e regiões com funções narrativas.
- Bíblia de personagens principais e secundários.
- Campanha organizada em 10 capítulos e 72 missões.
- Storyboard detalhado da primeira missão, com gameplay, cutscenes, falas, som, câmera e animações.
- 14 flashbacks jogáveis independentes.
- 24 cadeias secundárias.
- Variáveis de escolhas e consequências.
- Plano técnico e fases de produção.
- Direção de arte, animação, áudio e testes.

## Preservado
- `index.html` original.
- Relatórios e progresso v2.0/v2.1.
- Sistemas já descritos no progresso anterior.

## Não alegar como implementado
- As 72 missões ainda são roteiro/documentação.
- Cutscenes, animações, diálogo ramificado e Colômbia ainda não foram programados.
- O protótipo ainda precisa de teste em navegador e Android real.

---

- v6.24: Bike Motorizada Yamaha e Triciclo Chopper Turbo (na concessionária e paradas nas favelas)
- v6.25: protagonista reestruturado (cabelo degrade, rosto detalhado, camiseta azul-marinho, bolsa FILA, tatuagem, bermuda jeans destruida, tenis e meias)
- v6.26: piloto na moto e NPCs com o modelo novo e roupas variadas (camiseta, bermuda/calca, bolsa, tatuagem, estampas)

## v6.28 - combustivel, posto, Pix, empurrar veiculo (so sintaxe validada)
- Posto: perto das bombas aparece AGIR "Abastecer" (dirigindo devagar ou empurrando). Gasolina $/L varia por dia; encher ou $20/$50
- Pagamento: Dinheiro ou Pix (QR, confirmacao, ID); animacao de abastecer; app Pix no Celular (chave, historico, enviar a contatos)
- Sem gasolina: veiculo para, jogador desce e EMPURRA (mais lento, cansa, gotas de suor, aviso com distancia do posto). Largar/Pegar pelo AGIR
- Oficina e velocimetro mantidos. Modo 3D: empurrar usa a animacao normal de andar
- Pagamento Dinheiro/Pix em todas as lojas (itens, comida, farmacia etc.)
- Emote "Danca do Casacao" (tecla G / botao 💃 a pe): balanco, maos no cabelo, maos atras da cabeca, bracos pra cima e giro final; mover-se cancela
- v6.28d: passinho do emote (pernas abertas, peso alternando), dt suavizado + resolucao adaptativa em todas as qualidades, botao de emote no estilo dos outros com icone SVG, grau com mola suave (equilibrio .72/.82/.95)
- v6.28e: despiste da policia: radio de visao 280, viatura mais lenta (150+16*estrelas, 115+8 sem ver, x CFG.sp), calma 7s (4s na favela), area de busca menor, sem reforco novo enquanto despista

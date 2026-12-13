# OPEN CITY — Etapas de implementação para Claude (v2.4)

Este documento é o roteiro de trabalho incremental. Claude deve executar **uma etapa por vez**, entregar os arquivos alterados, explicar como testar e aguardar autorização antes de avançar para a próxima etapa grande.

## Regras obrigatórias para Claude
1. Abrir e auditar o projeto recebido antes de editar.
2. Preservar `index.html` e todos os sistemas existentes; não recriar o jogo do zero.
3. Fazer backup/versionamento antes de cada etapa.
4. Não implementar tudo de uma vez.
5. Não inventar que algo foi testado: separar teste automatizado, teste em navegador e teste em Android real.
6. Não adicionar dependências externas sem justificar.
7. Manter o jogo leve para Android de entrada: limitar partículas, luzes, entidades e áudio simultâneo.
8. Separar dados, lógica, interface e assets quando possível.
9. Nunca pedir acesso amplo ao armazenamento quando o seletor de arquivos do Android for suficiente.
10. Não enviar MP3 do usuário para servidor.
11. Mecânicas criminosas permanecem abstratas e exclusivas do jogo; não incluir procedimentos reais de furto, ligação direta ou uso de armas.
12. Não remover conteúdo narrativo nem alterar a história sem autorização.

## Etapa 0 — Auditoria da base
**Claude deve:** identificar arquitetura real, versão, loop principal, sistema de save, áudio, veículos, garagem, menus, responsividade e suporte a touch.

**Entregar:** `AUDITORIA-v2.4.md`, backup da base e lista de riscos.

**Aceite:** nenhuma edição funcional nesta etapa; mapa claro de onde cada sistema será integrado.

## Etapa 1 — Fundação de estado e eventos
- Criar/organizar estado persistente para equipamentos por veículo.
- Criar eventos internos para `vehicle_selected`, `vehicle_entered`, `vehicle_exited`, `garage_opened`, `save_loaded`.
- Garantir migração de saves antigos com valores padrão.
- Criar testes de salvar/carregar sem perder dados antigos.

**Aceite:** save antigo continua carregando; novos campos não quebram o jogo.

## Etapa 2 — Garagem e personalização de veículo
- Integrar slots de acessórios e compatibilidade por veículo.
- Criar interface de som automotivo.
- Instalar/remover equipamento visual fictício.
- Salvar configuração individual por veículo.

**Aceite:** trocar de carro não transfere indevidamente o paredão; cada carro mantém seu próprio conjunto.

## Etapa 3 — Paredão portátil e encaixe
- Criar item portátil de paredão.
- Criar pontos de encaixe por classe de veículo.
- Criar interação contextual para guardar, retirar e instalar.
- Criar animação curta, sem simular instalação elétrica.
- Validar colisão, câmera e limite de carga abstrato.

**Aceite:** não é possível encaixar em veículo incompatível; o equipamento não desaparece nem duplica.

## Etapa 4 — Áudio do veículo
- Criar estados desligado/ligado.
- Criar controle de volume separado.
- Criar mixagem por distância e interior/exterior.
- Criar integração com rádio fictício.
- Pausar/atenuar durante cutscenes e restaurar estado depois.

**Aceite:** sem áudio duplicado, sem volume inesperado ao abrir o jogo e sem vazamento de áudio após trocar de veículo.

## Etapa 5 — Importador de MP3 local
- Confirmar ambiente de execução: navegador, PWA ou APK/WebView.
- Implementar seletor de arquivos acionado pelo jogador.
- Filtrar MP3, validar arquivo e mostrar erros claros.
- Reproduzir localmente, sem upload.
- Criar biblioteca, fila, playlists e controles básicos.
- Tratar perda de acesso e opção de selecionar novamente.
- Avaliar IndexedDB somente se a persistência for necessária e suportada.

**Aceite:** selecionar e reproduzir MP3 real em Android; fechar/reabrir não pode corromper o save nem travar o menu. Documentar limitações do ambiente.

## Etapa 6 — Eventos automotivos
- Criar encontros de carros em locais do mapa.
- Adicionar NPCs, agenda e convites.
- Criar eventos de exposição de veículos e paredões.
- Criar reputação automotiva e recompensas cosméticas.
- Criar fotografia/álbum de veículos.

**Aceite:** eventos opcionais, com desempenho controlado e sem bloquear missões principais.

## Etapa 7 — Integração com campanha
- Definir missões que apresentam garagem, personalização e música.
- Introduzir o primeiro encontro automotivo numa missão secundária ou marco adequado.
- Liberar o sistema permanentemente após a apresentação.
- Criar diálogos e convites posteriores que reconhecem os veículos do jogador.

**Aceite:** mecânica apresentada uma vez e utilizável no mundo aberto; progresso salvo.

## Etapa 8 — Sistemas complementares de mundo vivo
Implementar em módulos separados, só depois da base:
- Clima e horário afetando eventos.
- Rotina de NPCs, encontros e calendário.
- Oficina estética e catálogo de peças fictícias.
- Lavagem de veículos e estado visual de sujeira.
- Guincho/assistência e recuperação de veículo.
- Serviços de entrega e trabalhos temporários.
- Feira, futebol, sinuca e atividades sociais.
- Fotografia, álbum, colecionáveis e notícias.
- Moradia, decoração e garagem ampliada.
- Agenda do celular, contatos e convites.
- Reputação por bairro e relações com NPCs.
- Rádio fictício com estações originais/licenciadas.
- Opções de acessibilidade: volume independente, legendas, tamanho de texto, controles e redução de efeitos.

**Aceite:** cada sistema tem tutorial, save, opção de desligar quando apropriado e testes de regressão.

## Etapa 9 — Otimização Android
- Medir FPS e memória em aparelho de entrada.
- Limitar vozes/sons simultâneos.
- Usar spritesheets e áudio comprimido adequado.
- Reduzir efeitos de luz e partículas em modo desempenho.
- Garantir botões grandes e áreas de toque adequadas.
- Testar rotação/orientação definida pelo jogo, retomada e pausa.

**Aceite:** jogar, dirigir e usar música sem travamentos críticos; registrar aparelho e condições do teste.

## Etapa 10 — Regressão e pacote
- Testar novo jogo, save antigo, save novo, missões, garagem, veículos, áudio e importação MP3.
- Conferir que nenhuma missão principal foi quebrada.
- Atualizar `CHANGELOG`, `PROGRESSO` e instruções.
- Entregar ZIP completo e relatório de testes.
- Não marcar funcionalidade como concluída se não foi testada no dispositivo indicado.

## Como Claude deve trabalhar em cada etapa

Para cada etapa, responder com:
1. O que encontrou na base.
2. Arquivos que pretende alterar.
3. Implementação realizada.
4. Testes executados e resultado real.
5. Limitações ainda existentes.
6. Próxima etapa sugerida.

**Prompt de execução:** “Leia `CLAUDE_ROTEIRO_ETAPAS-v2.4.md` e `SISTEMA_PAREDAO_E_MP3-v2.4.md`. Comece somente pela Etapa 0. Não implemente etapas futuras. Preserve integralmente os sistemas atuais e entregue auditoria antes de modificar o jogo.”

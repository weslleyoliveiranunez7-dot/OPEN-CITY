# OPEN CITY v2.0 — Relatório de integração

## Implementado (v1.1 a v2.0)
- v1.1 identidade brasileira · v1.2 documentos e BRASIL DIGITAL · v1.3 empregos · v1.4 governo e eleições · v1.5 justiça e carreiras públicas
- v1.6 calendário real (feriados, Páscoa/Carnaval calculados), 17 eventos com efeitos, cultura, barracas e paredão com som original
- v1.7 vida social: 10 pessoas, afinidade, aniversários, convites aleatórios, time e grupos
- v1.8 serviços públicos: saúde, educação (+salário), ônibus, auxílio, 156 e emergências
- v1.9 celular com 11 apps ligados ao estado real do jogo
- v2.0 garantia dos lugares essenciais no mapa, menu sem duplicação, testes de integração

## Testes (Node, DOM simulado)
Passaram: 1 ano de jogo, 34 telas, datas/feriados, salário x escolaridade, XP x evento, promoções, feriado fechando prefeitura, turno pago, emergência, processo com ano do jogo, save novo e save da v1.5.
Não testado: navegador e celular reais (visual, toque, joystick, áudio do paredão, desempenho).

## Problema encontrado e corrigido
O mapa (semente fixa) não tinha prefeitura, hospital, terminal, escola, UBS, correios, barbearia, restaurante, feira nem igreja. Agora são garantidos por renomeação de prédios (layout intacto).

## Ainda falta
- Propriedades e moradia (patrimônio hoje = saldo + veículos)
- NPCs andando pelo mapa com a rotina, ônibus e viaturas visíveis, cidade decorada em festa
- Governo estadual/federal, vereadores como personagens, feira livre, futebol jogável
- Botão do celular no HUD, notificações, mapa visual, mensagens, Pix
- Zona rural, condomínios com visual próprio, universidade como prédio
- Idade fixa em 22; música regional no paredão

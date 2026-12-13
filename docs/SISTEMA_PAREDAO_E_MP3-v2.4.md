# OPEN CITY — Sistema de paredão e MP3 pessoal (v2.4)

## Objetivo

Adicionar uma experiência musical de mundo aberto: o jogador pode equipar um carro com um paredão, transportar/instalar o conjunto, ligar e desligar o som e reproduzir arquivos MP3 escolhidos pelo próprio jogador no celular.

**Regra de escopo:** isso é uma funcionalidade de jogo e reprodução local de arquivos escolhidos pelo usuário. Não é um sistema para procurar, copiar ou acessar escondido a biblioteca inteira do aparelho. O jogo nunca deve enviar as músicas para um servidor.

## 1. Experiência do jogador

### 1.1 Equipar o carro
- Acessar a garagem ou oficina.
- Abrir a categoria **Som automotivo**.
- Escolher um conjunto visual de paredão entre modelos fictícios.
- Conferir compatibilidade com o veículo selecionado.
- Instalar, remover ou trocar o conjunto.
- O carro salvo mantém o equipamento instalado após fechar e abrir o jogo.

### 1.2 Transportar e encaixar
- Alguns carros têm espaço compatível no porta-malas, caçamba ou área traseira.
- O jogador pode levar um paredão portátil e encaixá-lo no compartimento compatível.
- A instalação deve ser representada por animação curta e interface contextual; não simular montagem elétrica real.
- Cada veículo tem uma ficha de compatibilidade: `supportsPortableSound`, `soundMountSlots`, `soundCargoCapacity`.
- Se o veículo não for compatível, explicar o motivo e oferecer a opção de guardar o equipamento na garagem.
- Não permitir que o objeto atravesse o veículo ou bloqueie a câmera/colisão.

### 1.3 Ligar e usar
- Botão contextual **Ligar som / Desligar som** perto do carro ou pelo menu rápido.
- O som acompanha o veículo enquanto ele se move.
- O volume percebido diminui conforme a distância do jogador/NPCs; dentro do carro, usar mixagem própria.
- O jogador pode ajustar volume do jogo e volume da música pessoal separadamente.
- O paredão pode ser usado em locais de encontro e eventos do mundo aberto.
- Não transformar o volume em ferramenta para prejudicar NPCs; eventos usam regras fictícias de convivência e horários.

### 1.4 Personalização visual
- Caixas e módulos com formatos originais.
- Acabamentos, cores, iluminação decorativa e adesivos.
- Configurações visuais pequenas/médias/grandes, limitadas pela compatibilidade do veículo.
- Animações de luz e vibração estilizada, sem exigir simulação física pesada.
- Salvar a configuração por veículo.

## 2. Arquivos MP3 do celular

### Fluxo recomendado no Android
1. No menu **Música > Minhas músicas > Importar MP3**, o jogador toca em **Escolher arquivos**.
2. Abrir o seletor de arquivos do Android por uma ação explícita do usuário.
3. Permitir selecionar um ou vários arquivos `.mp3`.
4. Validar o tipo e a extensão; rejeitar arquivos inválidos com mensagem clara.
5. Mostrar os arquivos selecionados numa biblioteca local do jogo.
6. Permitir tocar, pausar, avançar, voltar, repetir, embaralhar e montar fila/playlist.
7. O jogador pode remover uma música da biblioteca do jogo sem apagar o arquivo original do celular.

### Requisitos de privacidade e compatibilidade
- Preferir o seletor nativo de arquivos do sistema (Android Storage Access Framework / seletor disponibilizado pelo navegador ou WebView).
- Não pedir permissão ampla para ler todo o armazenamento se o seletor de arquivos resolver o caso.
- Não varrer pastas, não ler arquivos sem seleção explícita e não enviar áudio para a internet.
- Não prometer acesso permanente ao caminho original: em navegador/WebView, o acesso pode depender do seletor e da implementação.
- Para a primeira versão, aceitar MP3 selecionado pelo usuário; formatos adicionais ficam para uma etapa futura.
- Tratar nomes de arquivo e metadados como dados não confiáveis; limitar tamanho de texto e tratar caracteres especiais.
- Se o ambiente perder o acesso ao arquivo após reiniciar, mostrar **Selecionar novamente** em vez de travar.
- Não incluir músicas comerciais no pacote do jogo. A biblioteca pessoal é fornecida pelo jogador.
- Exibir aviso curto: “Use apenas arquivos que você tem direito de reproduzir.”

### Implementação para o protótipo web
- Criar `src/systems/personal-music.js`.
- Usar um seletor de arquivo acionado por clique do jogador, com filtro de MP3.
- Reproduzir localmente com o elemento de áudio do navegador/WebView; não fazer upload.
- Gerenciar corretamente a URL temporária do arquivo e liberá-la quando a faixa for removida ou substituída.
- Se for necessário manter cópias locais entre sessões, avaliar IndexedDB com limite de armazenamento, tratamento de quota e opção **Limpar músicas importadas**. Não depender de `localStorage` para guardar arquivos de áudio.
- A persistência de referências de arquivo varia por navegador/WebView; implementar recuperação amigável.
- Não iniciar reprodução com áudio alto automaticamente. Respeitar volume salvo e controles de acessibilidade.

## 3. Interface de música

Tela **Música**:
- Tocando agora: título/arquivo, estado de reprodução e barra de progresso.
- Biblioteca: músicas importadas pelo jogador.
- Fila: próxima faixa e reordenação.
- Play/pause, anterior/próxima, repetir, embaralhar.
- Playlists criadas pelo jogador.
- Volume de música pessoal separado do volume de efeitos e do rádio fictício.
- Botão para remover da biblioteca (não apaga o arquivo do aparelho).
- Estado vazio com instrução para importar o primeiro MP3.
- Erros compreensíveis: arquivo não suportado, arquivo indisponível, falha de reprodução, armazenamento cheio.

Não mostrar letras de músicas automaticamente nem buscar letras na internet.

## 4. Rádio do jogo x MP3 pessoal

São duas fontes distintas:
- **Rádio da cidade:** estações fictícias e trilhas licenciadas/originais incluídas legalmente no jogo.
- **Minhas músicas:** arquivos MP3 escolhidos no aparelho.

O jogador pode alternar entre as fontes. Ao iniciar uma missão ou cutscene, o jogo pode reduzir temporariamente a música por mixagem, mas deve restaurar o volume anterior ao terminar. Dar opção de desligar essa redução automática.

## 5. Dados e salvamento

Exemplo conceitual de estado (adaptar ao formato real do projeto):

```json
{
  "vehicleId": "car_sedan_01",
  "soundSystem": {
    "modelId": "paredao_compacto_02",
    "installed": true,
    "portable": false,
    "visualPreset": "led_azul",
    "isOn": false
  },
  "musicSettings": {
    "personalMusicVolume": 0.65,
    "gameRadioVolume": 0.45,
    "shuffle": false,
    "repeatMode": "off",
    "activeSource": "personal"
  }
}
```

Não salvar caminhos absolutos como se fossem permanentes. Salvar preferências, IDs internos e metadados mínimos. O acesso às faixas deve ser revalidado quando o jogo abrir.

## 6. Sistemas que se conectam ao paredão

- **Encontros de carros:** pontos sociais com carros estacionados, conversa, música e personalização.
- **Eventos de som:** eventos fictícios com categorias visuais, apresentação e pontuação estilizada; sem competição baseada em níveis perigosos de pressão sonora.
- **Modo exposição:** estacionar, abrir porta-malas/caçamba e mostrar o conjunto equipado.
- **Reputação automotiva:** reconhecimento por participação em encontros e eventos, sem bônus de violência.
- **Fotografia:** registrar carro, pintura e paredão para álbum do jogador.
- **Convites e agenda:** NPCs podem convidar o jogador para encontros e eventos.
- **Oficina estética:** pintura, rodas, adesivos, suspensão visual e iluminação decorativa.
- **Garagem ampliada:** guardar veículos e configurações diferentes de som por carro.
- **Perfis de áudio:** presets de volume/equalização simples, sempre limitados ao áudio do jogo e sem simular equipamento real.
- **Controle de vizinhança:** eventos têm horários e locais próprios; reclamações são consequências narrativas leves e não instruções para perturbar pessoas.

## 7. Critérios de aceite

- [ ] Jogador consegue escolher MP3 pelo seletor do Android.
- [ ] Só arquivos escolhidos explicitamente aparecem na biblioteca.
- [ ] MP3 toca, pausa, avança e entra na fila sem travar o jogo.
- [ ] Remover da biblioteca não apaga o arquivo original.
- [ ] Falha de acesso após reiniciar gera opção de selecionar novamente.
- [ ] O jogo não faz upload dos arquivos.
- [ ] Paredão pode ser instalado/removido em veículos compatíveis.
- [ ] Paredão portátil pode ser transportado e encaixado em compartimento compatível.
- [ ] Estado visual e equipamento persistem no save.
- [ ] Som acompanha o carro e tem controle de volume independente.
- [ ] Rádio fictício e MP3 pessoal são fontes separadas.
- [ ] Testado em Android real e em navegador desktop.
- [ ] Desempenho permanece estável em aparelho Android de entrada.

## 8. Limites técnicos a confirmar

O projeto atual é um protótipo HTML/Canvas. A seleção de arquivos e a reprodução local podem funcionar em navegador/WebView compatível, mas o comportamento de persistência depende do ambiente usado para empacotar o jogo. Claude deve primeiro identificar se o projeto roda como página web, PWA ou APK/WebView e escolher a integração apropriada. Não afirmar que a biblioteca persiste em todos os aparelhos antes de testar.

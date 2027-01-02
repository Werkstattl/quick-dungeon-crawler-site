export const faq: Record<string, { question: string; answer: string }> = {
  hardcore: {
    question: 'Devo começar no modo Hardcore?',
    answer:
      'Para começar, recomendamos o modo normal. Se morrer, você mantém o inventário, os equipamentos em uso e o ouro. O modo Hardcore está disponível desde o início. Escolha esse modo se quiser conquistar tudo isso de novo após cada derrota. Faça uma cópia dos dados do jogo antes de ativar o Hardcore para um herói existente.',
  },
  'dungeon-paths': {
    question: 'Qual é a diferença entre os quatro caminhos da masmorra?',
    answer:
      '“Equilibrado” oferece a combinação habitual de eventos. Em “Espólios”, você encontra mais baús de tesouro e menos inimigos. Em “Santuário”, aparecem mais santuários e ainda menos inimigos. Em “Descida”, é mais provável que você encontre logo a porta para a próxima sala.',
  },
  'blood-altar': {
    question: 'Onde encontro o Altar de sangue?',
    answer:
      'A partir da versão 4.5.4, o primeiro Altar de sangue aparece no andar 2, 3 ou 4 de cada nova partida. Desative o Modo automático antes de escolher o caminho e confira o registro na sala 1. Ignorar portas não dá chances extras.',
  },
  towns: {
    question: 'Onde ficam Emberbrook e Ironhaven?',
    answer:
      'Emberbrook fica no andar 5 e Ironhaven, no andar 10. As duas são paradas opcionais antes da escolha do caminho. Você pode descansar na pousada de ambas. A barraca do mercado de Emberbrook vende equipamentos, e o alquimista de Ironhaven vende uma bomba de uso único.',
  },
  'save-data': {
    question: 'Como faço uma cópia dos dados do jogo ou transfiro meu progresso para outro dispositivo?',
    answer:
      'No menu, abra “Exportar/Importar dados”. Copie todo o conteúdo exportado e guarde-o fora do jogo. No dispositivo de destino, abra o mesmo menu, cole o conteúdo no campo de importação e confirme. A importação substitui os dados do jogador nesse dispositivo e reinicia a partida na masmorra. Não é possível combinar dois jogos salvos dessa forma. As cópias automáticas ficam no dispositivo de origem.',
  },
  'audio-settings': {
    question: 'Como ouvir minhas músicas ou podcasts enquanto jogo?',
    answer:
      'Abra Menu → Configurações, ajuste “Música” para 0% e toque em “Aplicar”. Para continuar ouvindo os efeitos, mantenha “Volume geral” e “Efeitos sonoros” acima de 0%. No Android, desligar a música do jogo pode evitar interrupções na reprodução em outros apps. Se o problema persistir, veja se há uma atualização do jogo.',
  },
  'auto-mode': {
    question: 'Como evito que o modo automático venda meus equipamentos?',
    answer:
      'Abra “Modo automático” no menu. Depois de desbloquear o modo, ative “Mostrar botão Auto”. Defina “Vender automaticamente abaixo de” como “Desativado” e “Vender automaticamente abaixo do nível” como 0. Cada filtro pode provocar uma venda por conta própria. Aplique as configurações e use o botão Auto para iniciar ou parar o modo. “Ataque automático” é uma configuração de combate à parte.',
  },
  gold: {
    question: 'Com o que vale a pena gastar ouro?',
    answer:
      'Você usa ouro para pagar por bênçãos, curas em santuários, ofertas de comerciantes e serviços da forja. Ao subir de nível, você pode sortear novas opções duas vezes de graça. Depois disso, cada sorteio custa ouro. Para refinar até +5, basta ter ouro e Pedras de Refino. Nos níveis de maldição de 1 a 5, o ferreiro do andar 13 vende uma ficha da forja por 10.000 de ouro. Nos níveis de 6 a 15, ele vende duas por 20.000 de ouro. Reserve um pouco de ouro para a partida atual. No modo normal, você mantém o ouro que sobrou mesmo se morrer.',
  },
  'item-tiers': {
    question: 'O que indica o patamar de um item?',
    answer:
      'O patamar dos equipamentos encontrados normalmente depende do nível de maldição. Quanto maior o patamar, melhores podem ser os atributos. A utilidade de um item também depende do nível, da raridade, dos atributos sorteados e do refino. Compare os bônus reais antes de trocar de equipamento.',
  },
  refining: {
    question: 'Como refino um item?',
    answer:
      'No inventário, abra “A Forja” ao lado de “Menu”. Escolha um item em “Refinar” e confira o nível no botão, por exemplo “Melhorar para +5”. Até +5, bastam ouro e Pedras de Refino. A partir de +6, se a Forja estiver bloqueada, cada etapa também custa uma ficha da forja. Para passar de +10, você precisa de equipamento de nível 100 e Núcleos de Guardião.',
  },
  curse: {
    question: 'Qual é o nível máximo de maldição e como faço para desbloqueá-lo?',
    answer:
      'O nível máximo de maldição é 15. A cada nível, os inimigos ficam mais fortes e os equipamentos encontrados normalmente sobem de patamar. Jogue sempre no maior nível já desbloqueado para liberar o próximo. Para desbloquear os níveis de 2 a 10, chegue ao andar 10. Para os níveis de 11 a 15, derrote o Monarca da Masmorra. Vencer o Monarca no nível de maldição 14 libera o nível 15. Se quiser uma partida mais fácil, escolha um nível menor.',
  },
  luck: {
    question: 'Para que serve a Sorte?',
    answer:
      'A Sorte aumenta a chance de encontrar equipamentos, companheiros e Núcleos de Guardião. Contra um inimigo comum sem modificador extra, 50 pontos de Sorte aumentam a chance de obter equipamento de 33,3% para 50%. O limite do atributo é 140. Para encontrar companheiros, o bônus já atinge o máximo com 48 pontos de Sorte. A Sorte não altera a raridade, o patamar nem a chance de obter Pedras de Refino.',
  },
  companions: {
    question: 'Como desbloqueio companheiros de forma permanente?',
    answer:
      'O Filhote de lobo está disponível desde o início. Você pode encontrar outros companheiros ao coletar a recompensa após uma luta. O nível do inimigo derrotado determina quais podem aparecer. Cada encontro rende tantos pontos quanto o seu nível de maldição, até o limite de 10 por encontro. Você precisa de 100 pontos para a Fada ajudante, 250 para o Dragãozinho, 500 para o Gato das sombras e 1.000 para o Filhote de fênix. Os companheiros desbloqueados começam cada partida na forma básica, no nível 1.',
  },
  'loot-rarity': {
    question: 'Qual é a chance de encontrar um equipamento lendário ou uma Relíquia?',
    answer:
      'Dos equipamentos gerados normalmente, 2% são lendários e 1,2% são Relíquias. Com 0 de Sorte, a chance de obter uma Relíquia é de 0,4% por inimigo comum derrotado sem modificador extra. A Sorte aumenta a chance de conseguir algum equipamento. O nível de maldição determina o patamar do item. As chances de cada raridade não mudam nos sorteios normais. Ao derrotar o Monarca da Masmorra, você sempre recebe uma Relíquia.',
  },
  'gear-rolls': {
    question: 'Por que dois itens do mesmo patamar e da mesma raridade têm atributos tão diferentes?',
    answer:
      'Cada tipo de equipamento tem um conjunto de atributos possíveis. O jogo sorteia os atributos e seus valores. Vários sorteios podem reforçar o mesmo atributo. O patamar e o nível influenciam a potência dos bônus, e a raridade determina o número básico de sorteios. Nos patamares de 11 a 15, aumentam os valores mínimos dos sorteios e os limites dos atributos percentuais.',
  },
  'stat-pools': {
    question: 'Por que meu martelo pode ter Sorte, mas não Vampirismo?',
    answer:
      'Os atributos possíveis dependem do tipo de equipamento. Martelos podem ter Sorte, mas nunca Vampirismo. Com espadas, machados, foices, adagas e manguais, acontece o contrário. As mesmas opções valem para os equipamentos encontrados e para os novos sorteios na forja.',
  },
  'guardian-cores': {
    question: 'Onde encontro Núcleos de Guardião e qual é a chance de conseguir um?',
    answer:
      'A partir do andar 20, você pode obter Núcleos de Guardião ao derrotar Guardiões de Andar. Cada sorteio bem-sucedido rende um núcleo. Com 0 de Sorte e nível de maldição de 1 a 9, a chance sobe de 2% no andar 20 para 5% no andar 45. No nível de maldição 15, ela sobe de 20% para 50% no mesmo trecho. Depois do andar 45, a chance não aumenta mais com a profundidade. A Sorte pode multiplicá-la por até 1,10, chegando a um máximo de 55%.',
  },
  'level-up-stats': {
    question: 'Os bônus ao subir de nível também aumentam os atributos dos meus equipamentos?',
    answer:
      'Os bônus de vida, ataque e defesa se aplicam aos valores básicos definidos pela classe e pela distribuição de pontos. Os valores dos equipamentos são somados depois. Já os bônus de chance de acerto crítico e Vampirismo são somados em pontos percentuais. Compare a melhoria exibida e fique de olho no limite de cada atributo.',
  },
  'damage-defense': {
    question: 'Por que um golpe causa menos dano do que indica meu ataque?',
    answer:
      'Para um golpe normal, o cálculo começa com ataque × ataque / (ataque + defesa do alvo). Se a defesa do alvo for igual ao seu ataque, o dano inicial será a metade do seu ataque. Depois entram as variações aleatórias, os acertos críticos e outros bônus. Se o inimigo se esquivar, você não causa dano nem recupera vida com Vampirismo.',
  },
  'paladin-healing': {
    question: 'Quanto a Bênção Divina do Paladino cura?',
    answer:
      '“Bênção Divina” começa curando 80% da vida máxima, com 10 segundos de recarga. Cada escolha de Maestria de classe acrescenta 10 pontos percentuais à cura ou reduz a recarga em um segundo. A cura não ultrapassa a vida que falta. Com habilidades automáticas no modo automático, o Paladino espera até ter 40% de vida ou menos e o ataque e a habilidade disponíveis.',
  },
  'rogue-special-ability': {
    question: 'Como o sangramento aumenta o dano do Surto Sangrento do Ladino?',
    answer:
      'O Ladino acumula até 5 cargas de sangramento com qualquer passiva ou 13 com “Feridas Abertas”. “Surto Sangrento” parte de 1,1 vez o ataque. Cada carga já presente soma 5% desse valor inicial. No limite, isso equivale a 1,375 ou 1,815 vez o ataque antes da defesa e de outros efeitos.',
  },
  'monster-modifiers': {
    question: 'Qual é a diferença entre um monstro “Defensivo” e um “Blindado”?',
    answer:
      '“Defensivo” é um tipo de inimigo com mais vida e defesa de base. “Blindado” é um modificador extra que multiplica a defesa por 1,6 e a velocidade de ataque por 0,85. Um monstro pode ser as duas coisas ao mesmo tempo. Outros modificadores permitem, por exemplo, regenerar vida, usar Vampirismo ou refletir dano.',
  },
  'class-mastery': {
    question: 'A Maestria de classe substitui a escolha de atributo?',
    answer:
      'Não. Nos níveis 10 e 30, você pode fortalecer a habilidade especial ou reduzir a recarga em um segundo. Você ainda escolhe um atributo e pode sortear as opções de novo duas vezes de graça. Os bônus só valem nesta partida.',
  },
  imprint: {
    question: 'Como transfiro um bônus especial com “Gravar”?',
    answer:
      'Em “A Forja → Gravar”, escolha um item desbloqueado do inventário com um bônus maior. O subtipo, o patamar e a raridade precisam ser iguais. O item do inventário será destruído. O item equipado mantém os atributos e o refino. Você paga ouro e, se a Forja estiver bloqueada, uma ficha da forja.',
  },
  'cursed-treasure': {
    question: 'Tesouro amaldiçoado: pegar o ouro ou enfrentar o Mímico?',
    answer:
      'A partir do andar 7, você pode escolher entre ouro sem combate e um Mímico com 50% mais vida que o de um baú comum. A vitória garante um item épico ou melhor. O modo automático pega o ouro. Desative-o antes do encontro se quiser lutar.',
  },
  'run-history': {
    question: 'Posso compartilhar uma partida anterior?',
    answer:
      'Abra “Menu → Histórico de partidas” e toque no ícone de compartilhar ao lado do resultado. O dispositivo guarda até dez resultados recentes, incluindo vitórias, derrotas e partidas abandonadas. Não é possível retomar essas partidas.',
  },
}

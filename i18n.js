'use strict';
/* CatBoard i18n: dicionário PT/EN (estrutura pronta pra ES: basta
   adicionar a chave 'es' em STRINGS e em SUPPORTED).
   Prioridade: ?lang= > escolha manual salva > idioma do navegador.
   Navegador sem idioma suportado cai em inglês. */
(function () {
  var SUPPORTED = ['pt', 'en'];
  var STORAGE_KEY = 'catboard-lang';

  var STRINGS = {
    pt: {
      metaTitle: 'CatBoard — jogo de encaixar gatos numa caixa de papelão 8×8',
      metaDescription: 'Jogue CatBoard grátis no navegador: encaixe gatos de formas diferentes numa caixona de papelão 8×8, feche linhas e colunas e aguente o máximo de turnos.',
      ogDescription: 'Encaixe gatos de formas diferentes numa caixona de papelão 8×8, feche linhas e colunas e aguente o máximo de turnos. Grátis, direto no navegador.',
      ogImageAlt: 'Gatinhos encaixados dentro de uma caixona de papelão no jogo CatBoard',
      homeMenu: 'Menu inicial', settings: 'Configurações', scoreboard: 'Placar',
      points: 'Pontos', turns: 'Turnos', turnsBest: 'rec.',
      boardAria: 'Caixona de papelão 8 por 8 do CatBoard em diorama isométrico. Arraste um gatinho da bandeja para dentro da caixa.',
      boxFull: 'Caixa cheia', boxFullTitle: 'Caixa cheia!',
      fimDecisionHelp: 'Nenhuma peça cabe agora. Quer usar uma ajuda para reabrir ou empacotar?',
      fimDecisionNoHelp: 'Nenhuma peça cabe agora e suas ajudas acabaram. Bora empacotar?',
      fimCatnip: 'Catnip (trocar 1 peça)', fimLaser: 'Laser (tirar 1 gato)',
      fimChuru: 'Churu (chamar raça)', fimFood: 'Pspsps! Ração',
      useExtra: 'Usar ajuda extra', continueWord: 'continuar',
      packSend: 'Empacotar e enviar', boxSent: 'Caixa enviada!',
      tagLabel: 'Etiqueta desta caixa', tagPlaceholder: 'ex.: noite tranquila',
      quickTags: 'Etiquetas rápidas', rankingTop5: 'Ranking · Top 5',
      rankingSub: 'Ranking local + Gatos da Casa · Global em breve',
      newBox: 'Nova caixona', helpsAria: 'Ajudas da partida', cancel: '✕ Cancelar',
      homeAria: 'Tela inicial', openProfile: 'Abrir perfil e configurações',
      visitor: 'Visitante', install: 'Instalar', installAria: 'Instalar aplicativo CatBoard',
      toggleSound: 'Alternar som',
      tagline: 'Encaixe os gatinhos na caixona de papelão 8×8!',
      bestScoreAria: 'Melhor pontuação',
      heroAria: 'Diorama interativo 3×3 com gatinhos dentro de uma caixona de papelão',
      treatsAria: 'Treats disponíveis', play: '▶ Jogar', keepPlaying: '▶ Continuar',
      newGame: '↻ Nova partida', wheel: 'Roleta', free: 'GRÁTIS', ranking: 'Ranking',
      howToPlay: 'Como jogar CatBoard', howToPlayHref: 'como-jogar/',
      seoH2: 'CatBoard: jogo de encaixar gatos numa caixa de papelão',
      seoP1: 'CatBoard é um jogo de encaixe gratuito para jogar direto no navegador, no celular ou no computador. Você recebe três peças por vez, cada uma formada por gatos deitados em formatos diferentes, e arrasta cada peça para dentro de uma caixona de papelão com grade 8×8.',
      seoP2: 'Quando uma linha ou uma coluna da caixa fica completa, a fileira limpa e abre espaço para mais gatos. A partida continua enquanto houver lugar para encaixar as peças da bandeja: o objetivo é fazer a maior pontuação e aguentar o máximo de turnos antes de a caixa encher.',
      seoLi1: 'Grade 8×8 numa caixona de papelão, com mão de três peças por vez.',
      seoLi2: 'Linha ou coluna cheia limpa a fileira e libera espaço.',
      seoLi3: 'Ajudas Catnip, Laser e Churu para destravar a partida quando a caixa aperta.',
      seoLi4: 'Ranking, recorde de pontos e de turnos, e aplicativo instalável que funciona offline depois da primeira visita.',
      seoLink: 'Veja como jogar CatBoard, as regras e as perguntas frequentes',
      profileTitle: 'Meu perfil', gameName: 'Nome no jogo',
      signInGoogle: 'Entrar com Google', saveName: 'Salvar nome', signOut: 'Sair',
      sound: 'Som', soundHint: 'ronrono ao encaixar', soundOn: 'Ligado', soundOff: 'Desligado',
      restart: 'Reiniciar partida', metricsTitle: 'Métricas',
      historyTitle: 'Histórico de partidas', clearHistory: 'Apagar histórico',
      language: 'Idioma', languageHint: 'português / english', switchLanguage: 'Trocar idioma',
      dailyWheel: 'Roleta Diária', goldenTag: 'MODO DOURADO — 7º dia!',
      wheelSubDefault: 'Gire 1× por dia grátis pra encher sua carteira.',
      spinWheelAria: 'Rolar roleta diária', spin: 'Rolar', spinNow: 'Girar agora!',
      close: 'Fechar', back: 'Voltar', globalRanking: 'Ranking Global',
      rankingLoading: 'Carregando ranking mundial…',
      breeds: ['original do Rui', 'frajola', 'preto', 'cinza', 'siamês', 'laranja', 'dourado raro'],
      churuPhrases: ['Churu!!', 'Miau!', 'Quero!', 'Nyaa!'],
      laserPhrases: ['Pega!', 'Ali!', 'Mrrp!'],
      bowlPhrases: ['Nhac!', 'Ração!', 'Delícia!'],
      petPhrases: ['Purrr...', 'Miau!', 'Nyaa~', 'Awnn!'],
      metricGames: 'Partidas', metricPtsPerGame: '{n} pts/partida', metricNoneSaved: 'nenhuma salva',
      metricTime: 'Tempo jogado', metricPerGame: '/partida',
      metricBest: 'Melhor partida', metricMaxTurns: '{n} turnos no máximo',
      metricAvgTurns: 'Média de turnos', metricTotalTurns: '{n} turnos no total',
      metricCatsPlaced: 'Gatos colocados', metricCells: '{n} células ocupadas',
      metricLines: 'Linhas fechadas', metricCombo: 'Combo máximo', metricBonusPts: '{n} pts de bônus',
      metricGolden: 'Douradas', metricGoldenPct: '{n}% dos gatos',
      metricBiggestClear: 'Maior fechamento', metricLinesN: '{n} linhas', metricClears: '{n} fechamentos',
      metricFavBreed: 'Raça mais colocada', metricCatsN: '{n} gatos',
      historyEmpty: 'Nenhuma partida salva ainda. Termine uma partida ou reinicie no meio para ela entrar aqui.',
      historyDetail: '{lines} linhas · combo x{combo} · {golden} dourada(s) · {dur} · {result}',
      historyRestarted: 'reiniciada no meio', historyFinished: 'encerrada',
      historyTurns: ' · {n} turnos', historyMore: 'Mostrando as 20 mais recentes de {n}.',
      tapPiece: 'toque peça', tapCat: 'toque gato', tapBreed: 'toque raça',
      leftOne: '1 resta', leftMany: '{n} restam',
      promptCatnip: 'Escolha a peça para trocar',
      promptLaser: 'Escolha um gato para distrair',
      promptChuru: 'Selecione a cor de gato para chamar',
      extraUsedWallet: 'Ajuda extra usada: +1 Catnip e +1 Laser na carteira.',
      catnipDone: 'Catnip! Peça trocada (restam {n}).',
      laserDone: 'Laser! O gatinho saiu atrás da luzinha (restam {n}).',
      churuDone: 'Churu! {n} gato(s) {breed} vieram correndo!',
      thisColor: 'essa cor',
      foodDoneOne: 'Pspsps! 1 gatinho foi comer!',
      foodDoneMany: 'Pspsps! {n} gatinhos foram comer!',
      statusDrag: 'Arraste um gatinho pra caixona.',
      statusNoFitWanderer: 'Não cabe! Arraste o andarilho ou use uma ajuda.',
      statusNoFitHelp: 'Um gatinho não cabe. Use Catnip, Laser, Churu ou Ração!',
      statusNoFitNone: 'Um gatinho não cabe em lugar nenhum.',
      comboMsg: 'Combo x{combo}! +{bonus} de bônus',
      comboGolden: ' com o gatinho dourado',
      goldenTriple: 'Gatinho dourado valeu o triplo!',
      dragMe: 'Me arraste!', moveMe: 'Me move!',
      wandererMsg: 'Andarilho! Arraste ele na caixa quando quiser (sem gastar turno).',
      wandererInBox: 'Andarilho na caixa! Arraste sem gastar turno.',
      bigWandererInBox: 'Gatão andarilho na caixa! Arraste sem gastar turno.',
      linesMany: '{n} fileiras de uma vez!', lineOne: 'Fileira fechada!',
      escalation: 'Caixona agitada! Gatos maiores estão chegando.',
      houseCats: ['Frajola da Caixa', 'Gatão Laranja', 'Mestre Siamês', 'Rei da Caixona'],
      player: 'Jogador', badgeNew: 'NOVA', badgeYou: 'VOCÊ', badgeHouse: 'CASA',
      rankingOnlineSub: 'Top mundial em tempo real + Gatos da Casa',
      rankingOfflineSub: 'Offline · ranking local + Gatos da Casa',
      fimText: '{score} pts em {turns} turnos · {lines} linha(s) · Best Score: {record}.',
      fragile: 'CatBoard · ↑↑ frágil', noFit: 'não cabe', goldenLabel: 'dourada',
      wandererLabel: 'andarilho', noMoves: 'sem movimentos',
      tussleCalmedBubble: 'Purrr... calminhos', tussleCalmed: 'Carinho acalmou a briga!',
      bellyBubble: 'Barriguinha!',
      bigWandererBelly: 'O gatão andarilho virou de barriguinha! Arraste ele quando quiser.',
      wandererBelly: 'O andarilho virou de barriguinha!',
      bellyHappy: 'Barriguinha feliz! Purrr...',
      noFood: 'Sem ração agora. Feche {n} linha(s) para ganhar +1 ração!',
      wandererCleared: 'Andarilho encaixou e fechou fileira!',
      bigWandererCleared: 'Gatão andarilho encaixou e fechou fileira!',
      wandererMoved: 'Andarilho reposicionado (sem gastar turno).',
      bigWandererMoved: 'Gatão andarilho reposicionado (sem gastar turno).',
      wandererClosedLine: 'O andarilho fechou fileira! +{n}',
      bigWandererClosedLine: 'O gatão andarilho fechou fileira! +{n}',
      wheelOfEach: 'De cada!',
      wheelSpinning: 'Girando…', wheelSlap: 'Tapão felino! Girando…',
      wheelWon: 'Você ganhou {label} ({sub})! Feche para receber',
      wheelFetching: 'Pegando {label}…',
      demoCombo: 'Combo x3! +40 de bônus',
      demoWheelGolden: 'Sequência: 6 dias · Roleta Dourada grátis!',
      demoWheelNormal: 'Sequência atual: 2 dia(s) · 1 giro grátis hoje.',
      tapPaw: 'Toque na patinha para girar!',
      profileSavedCloud: 'Perfil salvo na nuvem.',
      profileOptional: 'Opcional: entre com o Google para resgatar bônus diário de ajudas.',
      streakOne: '1 dia seguido', streakMany: '{n} dias seguidos',
      legacyExtras: 'extras legadas: {n}', bonusViaWheel: 'bônus via Roleta Diária',
      loginUnavailable: 'Login indisponível agora',
      signInToSpin: 'Entrar com Google para girar',
      wheelOptional: 'Opcional: entre com o Google para girar 1× por dia grátis.',
      loadingProfile: 'Carregando perfil…', preparingWheel: 'Conectado! Preparando sua roleta…',
      retryProfile: 'Tentar carregar perfil',
      profileLoadFailed: 'Conectado com o Google, mas falhou ao ler o perfil.',
      closeToReceive: 'Fechar para receber',
      spinGolden: 'Girar Roleta Dourada!',
      wheelTestMode: 'Modo teste (dev): giros infinitos liberados · Sequência: {n} dia(s).',
      wheelStreak: 'Sequência atual: {n} dia(s) · 1 giro grátis hoje.',
      goldenDayTap: 'Dia dourado! Toque na patinha!',
      comeBackTomorrow: 'Volte amanhã!',
      wheelClaimed: 'Giro de hoje já resgatado! Sequência: {n} dia(s).',
      wheelTestPrize: 'Modo teste (dev): {label} ({sub})!',
      wheelClaimedStatus: 'Roleta diária resgatada: {label} · sequência {n} dia(s).',
      wheelClaimFailed: 'Não foi possível resgatar: {err}',
      loginNotConfigured: 'Login ainda não configurado neste endereço. No ar ele liga sozinho; local, preencha firebase-config.js.',
      profileCreated: 'Perfil criado! Kit 1/1/1 na carteira + giro grátis na Roleta Diária.',
      profileLoadedSpin: 'Perfil carregado! Giro grátis disponível na Roleta Diária.',
      profileLoadedClaimed: 'Perfil carregado. Roleta de hoje já resgatada.',
      profileSaveFailed: 'Logado, mas não consegui salvar o perfil: {err}',
      errDomain: 'domínio não autorizado no Firebase (Authentication > Settings > Authorized domains).',
      errProvider: 'provedor Google não ativado no Firebase Authentication.',
      errCancelled: 'login cancelado.',
      errPermission: 'Firestore negou — confira se as regras foram publicadas.',
      errNetwork: 'sem rede agora.', errUnexpected: 'erro inesperado.',
      connectingGoogle: 'Conectando ao login do Google…',
      loginUnavailableErr: 'Login indisponível agora: {err}',
      openingGoogle: 'Abrindo o login do Google…',
      popupRedirect: 'Popup bloqueado, indo pelo redirecionamento…',
      signedOut: 'Você saiu. O jogo continua neste aparelho.',
      nameEmpty: 'Nome não pode ficar vazio.', nameSaved: 'Nome salvo no perfil.',
      nameSaveFailed: 'Não salvou: {err}',
      startGameFirst: 'Comece uma partida pra usar a ajuda extra.',
      extraUsedGame: 'Ajuda extra usada nesta partida.',
      extraFailed: 'Não consegui usar a ajuda extra: {err}',
      demoEmail: 'perfil de exemplo',
      demoDaily: 'Login diário resgatado: 4 dias seguidos, +1 ajuda extra no banco.',
      loginRetry: 'Login indisponível agora: {err} Toque em Entrar pra tentar de novo.'
    },
    en: {
      metaTitle: 'CatBoard — fit cats into an 8×8 cardboard box',
      metaDescription: 'Play CatBoard free in your browser: fit cats of different shapes into an 8×8 cardboard box, clear rows and columns, and survive as many turns as you can.',
      ogDescription: 'Fit cats of different shapes into an 8×8 cardboard box, clear rows and columns, and survive as many turns as you can. Free, right in your browser.',
      ogImageAlt: 'Little cats fitted inside a cardboard box in the game CatBoard',
      homeMenu: 'Home menu', settings: 'Settings', scoreboard: 'Score',
      points: 'Score', turns: 'Turns', turnsBest: 'best',
      boardAria: 'CatBoard 8 by 8 cardboard box in an isometric diorama. Drag a kitty from the tray into the box.',
      boxFull: 'Box full', boxFullTitle: 'Box full!',
      fimDecisionHelp: 'No piece fits right now. Use a treat to make room, or pack it up?',
      fimDecisionNoHelp: 'No piece fits and your treats are gone. Time to pack it up?',
      fimCatnip: 'Catnip (swap 1 piece)', fimLaser: 'Laser (remove 1 cat)',
      fimChuru: 'Churu (call a breed)', fimFood: 'Pspsps! Kibble',
      useExtra: 'Use extra treat', continueWord: 'keep going',
      packSend: 'Pack & ship', boxSent: 'Box shipped!',
      tagLabel: 'Label this box', tagPlaceholder: 'e.g. cozy night',
      quickTags: 'Quick labels', rankingTop5: 'Ranking · Top 5',
      rankingSub: 'Local ranking + House Cats · Global soon',
      newBox: 'New box', helpsAria: 'Treats this game', cancel: '✕ Cancel',
      homeAria: 'Home screen', openProfile: 'Open profile and settings',
      visitor: 'Guest', install: 'Install', installAria: 'Install the CatBoard app',
      toggleSound: 'Toggle sound',
      tagline: 'Fit the kitties into the 8×8 cardboard box!',
      bestScoreAria: 'Best score',
      heroAria: 'Interactive 3×3 diorama with kitties inside a cardboard box',
      treatsAria: 'Available treats', play: '▶ Play', keepPlaying: '▶ Keep playing',
      newGame: '↻ New game', wheel: 'Wheel', free: 'FREE', ranking: 'Ranking',
      howToPlay: 'How to play CatBoard', howToPlayHref: 'how-to-play/',
      seoH2: 'CatBoard: the cat box-fitting puzzle game',
      seoP1: 'CatBoard is a free block puzzle game you play right in your browser, on phone or computer. You get three pieces at a time, each made of cats lying down in a different shape, and drag each piece into a cardboard box with an 8×8 grid.',
      seoP2: 'When a row or column of the box is complete, it clears and makes room for more cats. The game goes on while there is space for the pieces in your tray: score as much as you can and survive as many turns as possible before the box fills up.',
      seoLi1: 'An 8×8 grid in one big cardboard box, with a hand of three pieces at a time.',
      seoLi2: 'A full row or column clears and frees up space.',
      seoLi3: 'Catnip, Laser and Churu treats to get unstuck when the box gets tight.',
      seoLi4: 'Ranking, best score and turn records, and an installable app that works offline after your first visit.',
      seoLink: 'See how to play CatBoard, the rules and the FAQ',
      profileTitle: 'My profile', gameName: 'In-game name',
      signInGoogle: 'Sign in with Google', saveName: 'Save name', signOut: 'Sign out',
      sound: 'Sound', soundHint: 'purrs when you place a cat', soundOn: 'On', soundOff: 'Off',
      restart: 'Restart game', metricsTitle: 'Stats',
      historyTitle: 'Game history', clearHistory: 'Clear history',
      language: 'Language', languageHint: 'english / português', switchLanguage: 'Switch language',
      dailyWheel: 'Daily Wheel', goldenTag: 'GOLDEN MODE — day 7!',
      wheelSubDefault: 'Spin free once a day to fill your wallet.',
      spinWheelAria: 'Spin the daily wheel', spin: 'Spin', spinNow: 'Spin now!',
      close: 'Close', back: 'Back', globalRanking: 'Global Ranking',
      rankingLoading: 'Loading world ranking…',
      breeds: ['Rui’s original', 'tuxedo', 'black', 'gray', 'Siamese', 'orange', 'rare golden'],
      churuPhrases: ['Churu!!', 'Meow!', 'Want!', 'Nyaa!'],
      laserPhrases: ['Got it!', 'There!', 'Mrrp!'],
      bowlPhrases: ['Nom!', 'Kibble!', 'Yummy!'],
      petPhrases: ['Purrr...', 'Meow!', 'Nyaa~', 'Aww!'],
      metricGames: 'Games', metricPtsPerGame: '{n} pts/game', metricNoneSaved: 'none saved',
      metricTime: 'Time played', metricPerGame: '/game',
      metricBest: 'Best game', metricMaxTurns: '{n} turns max',
      metricAvgTurns: 'Avg. turns', metricTotalTurns: '{n} turns total',
      metricCatsPlaced: 'Cats placed', metricCells: '{n} cells filled',
      metricLines: 'Lines cleared', metricCombo: 'Best combo', metricBonusPts: '{n} bonus pts',
      metricGolden: 'Golden cats', metricGoldenPct: '{n}% of cats',
      metricBiggestClear: 'Biggest clear', metricLinesN: '{n} lines', metricClears: '{n} clears',
      metricFavBreed: 'Most placed breed', metricCatsN: '{n} cats',
      historyEmpty: 'No games saved yet. Finish a game or restart mid-game and it will show up here.',
      historyDetail: '{lines} lines · combo x{combo} · {golden} golden · {dur} · {result}',
      historyRestarted: 'restarted mid-game', historyFinished: 'finished',
      historyTurns: ' · {n} turns', historyMore: 'Showing the 20 most recent of {n}.',
      tapPiece: 'tap a piece', tapCat: 'tap a cat', tapBreed: 'tap a breed',
      leftOne: '1 left', leftMany: '{n} left',
      promptCatnip: 'Pick a piece to swap',
      promptLaser: 'Pick a cat to distract',
      promptChuru: 'Pick a cat color to call',
      extraUsedWallet: 'Extra treat used: +1 Catnip and +1 Laser in your wallet.',
      catnipDone: 'Catnip! Piece swapped ({n} left).',
      laserDone: 'Laser! The kitty chased the little light away ({n} left).',
      churuDone: 'Churu! {n} {breed} cat(s) came running!',
      thisColor: 'this color',
      foodDoneOne: 'Pspsps! 1 kitty went to eat!',
      foodDoneMany: 'Pspsps! {n} kitties went to eat!',
      statusDrag: 'Drag a kitty into the box.',
      statusNoFitWanderer: 'No fit! Drag the wanderer or use a treat.',
      statusNoFitHelp: 'A kitty doesn’t fit. Use Catnip, Laser, Churu or Kibble!',
      statusNoFitNone: 'A kitty fits nowhere.',
      comboMsg: 'Combo x{combo}! +{bonus} bonus',
      comboGolden: ' with the golden kitty',
      goldenTriple: 'The golden kitty scored triple!',
      dragMe: 'Drag me!', moveMe: 'Move me!',
      wandererMsg: 'Wanderer! Drag it around the box anytime (free move).',
      wandererInBox: 'Wanderer in the box! Drag it for free.',
      bigWandererInBox: 'Big wanderer in the box! Drag it for free.',
      linesMany: '{n} lines at once!', lineOne: 'Line cleared!',
      escalation: 'The box is getting rowdy! Bigger cats are coming.',
      houseCats: ['Box Tuxedo', 'Big Orange', 'Siamese Master', 'King of the Box'],
      player: 'Player', badgeNew: 'NEW', badgeYou: 'YOU', badgeHouse: 'HOUSE',
      rankingOnlineSub: 'Live world top + House Cats',
      rankingOfflineSub: 'Offline · local ranking + House Cats',
      fimText: '{score} pts in {turns} turns · {lines} line(s) · Best Score: {record}.',
      fragile: 'CatBoard · ↑↑ fragile', noFit: 'no fit', goldenLabel: 'golden',
      wandererLabel: 'wanderer', noMoves: 'no moves',
      tussleCalmedBubble: 'Purrr... calm now', tussleCalmed: 'Pets calmed the tussle!',
      bellyBubble: 'Belly!',
      bigWandererBelly: 'The big wanderer rolled over for belly rubs! Drag it anytime.',
      wandererBelly: 'The wanderer rolled over for belly rubs!',
      bellyHappy: 'Happy belly! Purrr...',
      noFood: 'No kibble right now. Clear {n} line(s) to earn +1!',
      wandererCleared: 'Wanderer fit in and cleared a line!',
      bigWandererCleared: 'Big wanderer fit in and cleared a line!',
      wandererMoved: 'Wanderer moved (free move).',
      bigWandererMoved: 'Big wanderer moved (free move).',
      wandererClosedLine: 'The wanderer cleared a line! +{n}',
      bigWandererClosedLine: 'The big wanderer cleared a line! +{n}',
      wheelOfEach: 'Of each!',
      wheelSpinning: 'Spinning…', wheelSlap: 'Cat slap! Spinning…',
      wheelWon: 'You won {label} ({sub})! Close to collect',
      wheelFetching: 'Fetching {label}…',
      demoCombo: 'Combo x3! +40 bonus',
      demoWheelGolden: 'Streak: 6 days · free Golden Wheel!',
      demoWheelNormal: 'Current streak: 2 day(s) · 1 free spin today.',
      tapPaw: 'Tap the paw to spin!',
      profileSavedCloud: 'Profile saved to the cloud.',
      profileOptional: 'Optional: sign in with Google to claim daily treat bonuses.',
      streakOne: '1 day streak', streakMany: '{n} day streak',
      legacyExtras: 'legacy extras: {n}', bonusViaWheel: 'bonus via Daily Wheel',
      loginUnavailable: 'Sign-in unavailable right now',
      signInToSpin: 'Sign in with Google to spin',
      wheelOptional: 'Optional: sign in with Google to spin free once a day.',
      loadingProfile: 'Loading profile…', preparingWheel: 'Connected! Setting up your wheel…',
      retryProfile: 'Retry loading profile',
      profileLoadFailed: 'Connected with Google, but reading your profile failed.',
      closeToReceive: 'Close to collect',
      spinGolden: 'Spin the Golden Wheel!',
      wheelTestMode: 'Test mode (dev): unlimited spins · Streak: {n} day(s).',
      wheelStreak: 'Current streak: {n} day(s) · 1 free spin today.',
      goldenDayTap: 'Golden day! Tap the paw!',
      comeBackTomorrow: 'Come back tomorrow!',
      wheelClaimed: 'Today’s spin is claimed! Streak: {n} day(s).',
      wheelTestPrize: 'Test mode (dev): {label} ({sub})!',
      wheelClaimedStatus: 'Daily wheel claimed: {label} · streak {n} day(s).',
      wheelClaimFailed: 'Could not claim: {err}',
      loginNotConfigured: 'Sign-in is not set up on this address yet. It turns on by itself online; locally, fill in firebase-config.js.',
      profileCreated: 'Profile created! 1/1/1 kit in your wallet + a free Daily Wheel spin.',
      profileLoadedSpin: 'Profile loaded! Free Daily Wheel spin available.',
      profileLoadedClaimed: 'Profile loaded. Today’s wheel is already claimed.',
      profileSaveFailed: 'Signed in, but I could not save your profile: {err}',
      errDomain: 'domain not authorized in Firebase (Authentication > Settings > Authorized domains).',
      errProvider: 'Google provider not enabled in Firebase Authentication.',
      errCancelled: 'sign-in cancelled.',
      errPermission: 'Firestore said no — check that the rules are published.',
      errNetwork: 'no network right now.', errUnexpected: 'unexpected error.',
      connectingGoogle: 'Connecting to Google sign-in…',
      loginUnavailableErr: 'Sign-in unavailable right now: {err}',
      openingGoogle: 'Opening Google sign-in…',
      popupRedirect: 'Popup blocked, switching to redirect…',
      signedOut: 'You signed out. The game stays on this device.',
      nameEmpty: 'Name cannot be empty.', nameSaved: 'Name saved to your profile.',
      nameSaveFailed: 'Could not save: {err}',
      startGameFirst: 'Start a game to use the extra treat.',
      extraUsedGame: 'Extra treat used in this game.',
      extraFailed: 'Could not use the extra treat: {err}',
      demoEmail: 'sample profile',
      demoDaily: 'Daily sign-in claimed: 4 day streak, +1 extra treat banked.',
      loginRetry: 'Sign-in unavailable right now: {err} Tap Sign in to try again.'
    }
  };

  function detect() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && SUPPORTED.indexOf(q) >= 0) return q;
    } catch (e) { /* segue */ }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) >= 0) return saved;
    } catch (e) { /* sem storage */ }
    var langs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      var base = String(langs[i] || '').toLowerCase().split('-')[0];
      if (SUPPORTED.indexOf(base) >= 0) return base;
    }
    return 'en';
  }

  var lang = detect();

  function t(key, vars) {
    var table = STRINGS[lang] || STRINGS.pt;
    var s = table[key];
    if (s === undefined) s = STRINGS.pt[key];
    if (s === undefined) return key;
    if (typeof s !== 'string') return s;
    if (vars) {
      for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
    }
    return s;
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function applyStatic() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t('metaTitle');
    setMeta('meta[name="description"]', t('metaDescription'));
    setMeta('meta[property="og:title"]', t('metaTitle'));
    setMeta('meta[property="og:description"]', t('ogDescription'));
    setMeta('meta[property="og:image:alt"]', t('ogImageAlt'));
    setMeta('meta[property="og:locale"]', lang === 'pt' ? 'pt_BR' : 'en_US');
    setMeta('meta[name="twitter:title"]', t('metaTitle'));
    setMeta('meta[name="twitter:description"]', t('ogDescription'));
    setMeta('meta[name="twitter:image:alt"]', t('ogImageAlt'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('a[data-i18n-href]').forEach(function (el) {
      el.setAttribute('href', t(el.getAttribute('data-i18n-href')));
    });
    // Nome de visitante é dinâmico (módulo do perfil), só traduz o placeholder.
    ['homeProfileName', 'perfilNome'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && (el.textContent === 'Visitante' || el.textContent === 'Guest')) {
        el.textContent = t('visitor');
      }
    });
    // Etiquetas rápidas: texto e valor acompanham o idioma.
    var tags = lang === 'pt'
      ? ['#recorde', '#fofura', '#gatao'] : ['#best', '#cuteness', '#bigcat'];
    document.querySelectorAll('.fim-chips button[data-tag]').forEach(function (btn, i) {
      if (tags[i]) { btn.textContent = tags[i]; btn.setAttribute('data-tag', tags[i]); }
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.textContent = lang === 'pt' ? 'EN' : 'PT';
      btn.setAttribute('aria-label', t('switchLanguage'));
    });
  }

  function setLang(next, save) {
    if (SUPPORTED.indexOf(next) < 0) return;
    lang = next;
    if (save !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* segue */ }
    }
    applyStatic();
    document.dispatchEvent(new CustomEvent('catboard-lang', { detail: { lang: lang } }));
  }

  function toggle() {
    var idx = SUPPORTED.indexOf(lang);
    setLang(SUPPORTED[(idx + 1) % SUPPORTED.length]);
  }

  window.CatI18n = {
    t: t,
    get lang() { return lang; },
    get locale() { return lang === 'pt' ? 'pt-BR' : 'en-US'; },
    setLang: setLang,
    toggle: toggle,
    applyStatic: applyStatic,
    supported: SUPPORTED.slice()
  };
  window.t = t;

  applyStatic();
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', toggle);
  });
})();

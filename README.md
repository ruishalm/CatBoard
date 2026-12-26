# CatBoard

![CatBoard](cover.jpg)

Jogo de encaixar gatinhos numa caixona de papelão em **diorama isométrico 3/4**. Grade 8×8, mão de 3 peças, gatos únicos (até 4 tiles), gatos compostos (`T` abraçado na barriga, `Z` face a face, `3×3` com 3 gatos que brigam formando nuvem de fumaça) e os **gatinhos andarilhos** (`1×1` e `2×2` pesado de chapéu que passeiam pelos tiles livres). Linha ou coluna cheia limpa a fileira.

Os modelos (`BODY_SLICES`, `BELLY_SLICES`, `PAW_SLICES` e `HATS`) e o motor de **sprite stacking em Canvas 2D** (`turn = -45°`, `squash = 0.75`, `Wall Culling`, contorno único 1px `#3B2219` e overlay hi-res) vêm diretamente do repo [PixelArtSkill](https://github.com/ruishalm/PixelArtSkill), sem WebGL, sem frameworks e **sem emojis** (ícones SVG limpos + pixel art do jogo).

## Recursos atuais

- **Tela inicial dedicada com diorama 3×3 vivo:** arraste e solte os gatos nos 9 tiles, toque rápido para carinho (com ronrono, corações pixel e **barriguinha pra cima**), briguinha ocasional com carinhas/patinhas voxel reais, andarilho indo comer na tigelinha e voltando, e a caixona fechando, chacoalhando e reabrindo com os gatos de barriga pra cima.
- **Treats & carteira persistente:** cards individuais `Catnip` (troca 1 peça na bandeja com nuvenzinha verde), `Laser` (faz 1 gato sair correndo atrás da luzinha vermelha) e `Churu` (chama todos os gatos da mesma cor caminhando pra baixo da tela), sincronizados no Firestore quando logado.
- **Roleta Diária com gatinho voxel:** botão central com patinha SVG, tapão no sentido horário, entrega calma nos pacotinhos `TREATS` ao fechar (`Fechar` ou `Fechar para receber`) e **10 travessuras aleatórias** antes de sair pela esquerda (derrubar Treat no estilo gatão, entortar Best Score, bater no vidro deixando patinhas, cochilo no Jogar, girar botão, som, roubar ração deixando os gatos bravos, entrar na briga da caixa, cabeçadinha no perfil e espiadinha final).
- **Pspsps! Ração:** ajuda grátis por partida (`1` inicial + `+1` a cada 10 fileiras fechadas, com barrinha de progresso).
- **Login Google + Ranking Global:** autenticação opcional via Firebase Hosting (`/__/firebase/init.json`), perfil na nuvem, e coleção pública `leaderboard/{uid}` (score monotônico no Firestore) somada aos Gatos da Casa e fallback offline.
- **PWA instalável e offline:** botão `Instalar` na barra superior (quando o navegador libera `beforeinstallprompt`), `manifest.webmanifest`, `sw.js` (`catboard-v20`), e layout mobile-first testado de `320×568` a `430px+` e paisagem.

## Próximos passos (Fase 3)

- **Monetização PWA honesta:** loja simples de pacotes de `Treats` (Catnip, Laser, Churu) e opção de anúncio recompensado (giro extra na roleta ou 1 Treat durante a partida).
- **Cosméticos e coleção:** chapéus (coroa e novos), pelagens especiais e skins de caixa desbloqueáveis por conquistas ou loja.
- **Rotação manual da caixa:** além da rotação automática de 90° ao fechar.
- **Limpeza pré-lançamento:** revisar/desligar a flag de roleta infinita em `dev` (`DEV_INFINITE_EMAILS`) antes da divulgação ampla.

## Estrutura

- `index.html` — o jogo inteiro (motor diorama 3/4 + UI SVG + perfil + Ranking Global + Roleta)
- `cat-voxels.js` — pacotes voxel compactos (RLE) gerados a partir do `PixelArtSkill`
- `scripts/build_diorama_cats.py` — gerador Python que deriva `cat-voxels.js` de `PixelArtSkill`
- `firestore.rules` — regras de segurança do Firestore (`users`, `boxes` e `leaderboard`)
- `manifest.webmanifest` e `sw.js` — PWA instalável e offline
- `firebase.json` e `.firebaserc` — alvos de Hosting `main` e `dev` no projeto `playcatboard`

## Deploy automático

- Produção: https://playcatboard.web.app (branch `main`)
- Dev: https://playcatboard-dev.web.app (branch `dev`)

As regras do Firestore (`firestore.rules`) são compartilhadas entre `main` e `dev` e publicadas com `firebase deploy --only firestore:rules`.

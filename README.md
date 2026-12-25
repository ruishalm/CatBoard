# CatBoard

Jogo de encaixar gatinhos numa caixona de papelão em **diorama isométrico 3/4**. Grade 8×8, mão de 3 peças, gatos únicos (até 4 tiles), gatos compostos (`T` abraçado na barriga, `Z` face a face, `3×3` com 3 gatos que brigam formando nuvem de fumaça!) e o **gatinho andarilho** (`1×1` de chapéu que passeia pelos tiles livres). Linha ou coluna cheia limpa a fileira.

Os modelos (`BODY_SLICES`, `BELLY_SLICES`, `PAW_SLICES` e `HATS`) e o motor de **sprite stacking em Canvas 2D** (`turn = -45°`, `squash = 0.75`, `Wall Culling`, contorno único 1px `#3B2219` e overlay hi-res) vêm diretamente do repo [PixelArtSkill](https://github.com/ruishalm/PixelArtSkill), sem WebGL e sem framework.

## Como jogar

Abra o `index.html` num navegador, ou sirva a pasta por http(s) pra instalar como PWA e jogar offline.

- Arraste a peça da bandeja pra caixona, ou toque pra selecionar e toque na grade.
- Toque rápido num gatinho dentro da caixa pra fazer carinho (`1×1` vira de barriguinha!).
- Os **andarilhos** (`1×1` e `2×2` pesado que treme a caixa!) andam sozinhos se houver espaço — pegue e recoloque sem gastar turno!
- Peça que não cabe fica apagada com aviso. Quando nenhuma peça couber, a caixa fecha com a patinha na fresta e oferece ajudas (`Desfazer`, `Pspsps! Ração` clicando na tigelinha, `Rerolar`, `Apagar`) ou empacotar e enviar com etiqueta pro Livrinho local.
- Limpar fileiras em turnos seguidos acumula combo e recarrega a tigelinha (`+1 🥣` a cada 5 linhas). Peça dourada rara vale mais.
- Sorteio justo (Mercy Hand garante ao menos 1 peça encaixável se alguma do jogo couber). Pontos, ★ Best Score, turnos, etiquetas e histórico ficam salvos no aparelho.

## Estrutura

- `index.html` — o jogo inteiro (motor diorama 3/4 + UI + perfil)
- `cat-voxels.js` — pacotes voxel compactos (RLE) gerados a partir do `PixelArtSkill`
- `scripts/build_diorama_cats.py` — gerador Python que deriva `cat-voxels.js` de `PixelArtSkill`
- `manifest.webmanifest` e `sw.js` — PWA instalável e offline
- `firebase.json` e `.firebaserc` — dois alvos de Hosting no projeto `playcatboard`

## Deploy automático

Push na `main` publica em https://playcatboard.web.app e push na `dev` publica em https://playcatboard-dev.web.app, via GitHub Actions.

Pra ativar, só falta um passo único:

1. **Secret da conta de serviço**: no Firebase, Configurações do projeto → Contas de serviço → Gerar nova chave privada. No GitHub, Settings → Secrets and variables → Actions → New repository secret, nome `FIREBASE_SERVICE_ACCOUNT_PLAYCATBOARD`, valor = JSON inteiro da chave. Apagar o arquivo da chave depois. Nunca mandar a chave pelo chat.

O workflow já está em `.github/workflows/deploy.yml` (o gatilho da `main` passa a valer quando essa alteração chegar na `main`). As regras do Firestore (`firestore.rules`) são compartilhadas entre `main` e `dev` e são publicadas manualmente com `firebase deploy --only firestore:rules`.

Sem o secret, o workflow para no primeiro passo e não publica nada.

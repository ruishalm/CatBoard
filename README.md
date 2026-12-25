# CatBoard

Jogo de encaixar gatinhos numa caixona de papelão. Grade 8×8, mão de 3 peças, um gato só por peça deitado no formato dela. Linha ou coluna cheia limpa a fileira.

O gato é o modelo voxel do repo [PixelArtSkill](https://github.com/ruishalm/PixelArtSkill), renderizado por sprite stacking em Canvas 2D, sem WebGL e sem framework: HTML, CSS e JS num arquivo só.

## Como jogar

Abra o `index.html` num navegador, ou sirva a pasta por http(s) pra instalar como PWA e jogar offline.

- Arraste a peça da bandeja pra caixona, ou toque pra selecionar e toque na grade.
- Peça que não cabe fica apagada com aviso.
- Limpar fileiras em turnos seguidos acumula combo. Peça dourada rara vale mais.
- Pontos, turnos e recordes ficam salvos no aparelho.

## Estrutura

- `index.html` — o jogo inteiro
- `manifest.webmanifest` e `sw.js` — PWA instalável e offline
- `firebase.json` e `.firebaserc` — dois alvos de Hosting no projeto `playcatboard`

## Deploy automático

Push na `main` publica em https://playcatboard.web.app e push na `dev` publica em https://playcatboard-dev.web.app, via GitHub Actions.

Pra ativar, dois passos únicos:

1. **Secret da conta de serviço**: no Firebase, Configurações do projeto → Contas de serviço → Gerar nova chave privada. No GitHub, Settings → Secrets and variables → Actions → New repository secret, nome `FIREBASE_SERVICE_ACCOUNT_PLAYCATBOARD`, valor = JSON inteiro da chave. Apagar o arquivo da chave depois. Nunca mandar a chave pelo chat.
2. **Workflow**: o arquivo pronto é `deploy-automatico-workflow.yml`. Ele precisa viver em `.github/workflows/deploy.yml` — criar esse arquivo pela interface do GitHub colando o conteúdo, ou liberar a permissão de workflows do app do Muse em github.com/settings/installations.

Sem o secret, o workflow para no primeiro passo e não publica nada. O gatilho da `main` só passa a valer quando o workflow estiver na `main` também.

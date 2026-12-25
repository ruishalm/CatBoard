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

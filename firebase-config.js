'use strict';
/* Config pública do app web do Firebase (playcatboard).
   No ar (playcatboard.web.app / playcatboard-dev.web.app) o jogo busca a
   config sozinho em /__/firebase/init.json, que o Hosting serve — aqui só
   precisa preencher pra testar login rodando local (localhost).
   Pra pegar: console do Firebase > Configurações do projeto > Seus apps >
   app Web > Configuração do SDK. Se ainda não existe app Web, crie um.
   Isto NÃO é segredo: é a config pública do cliente. Quem protege os
   dados são as regras do Firestore (firestore.rules). */
window.CATBOARD_FIREBASE_CONFIG = null;
/* Exemplo do formato:
window.CATBOARD_FIREBASE_CONFIG = {
  apiKey: '...',
  authDomain: 'playcatboard.firebaseapp.com',
  projectId: 'playcatboard',
  storageBucket: 'playcatboard.firebasestorage.app',
  messagingSenderId: '...',
  appId: '...'
};
*/

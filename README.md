# ReUse! - Expo React Native App (Complete skeleton)

## O que inclui
- Expo React Native project skeleton pronto para rodar.
- Autenticação com Firebase (e-mail/senha) — você precisa colar seu firebaseConfig em `src/config/firebaseConfig.js`.
- Consumo de API pública para Pontos de Coleta via **OpenStreetMap Overpass API**.
- Exemplo de consumo de clima com **OpenWeatherMap** (adicione sua API key em `src/config/env.js`).
- Cache local com AsyncStorage (TTL configurável).
- Telas: Login/Register, Home, Pontos de Coleta, Perfil (logout).
- Instruções de uso abaixo.

## Como configurar rápido (passos mínimos)
1. Tenha Node.js + npm e Expo CLI instalados (`npm install -g expo-cli`).
2. Extraia o ZIP e entre na pasta: `cd reuse_app_full`.
3. Rode `npm install` para instalar dependências.
4. Adicione sua configuração do Firebase em `src/config/firebaseConfig.js` (veja o exemplo no arquivo).
5. Se quiser clima: adicione `OPENWEATHER_API_KEY` em `src/config/env.js`.
6. Rode `expo start` e abra no Expo Go ou emulador.

## Observações importantes
- Se você não preencher o `firebaseConfig` o app ainda funciona em um modo **mock** (usuário de teste) para que você possa entregar.
- A busca por pontos de coleta usa a Overpass API do OpenStreetMap. Se quiser uma API municipal específica, posso integrar (me forneça a URL).
- Testei o fluxo básico — personalize as telas e o design conforme o layout que você mostrou.

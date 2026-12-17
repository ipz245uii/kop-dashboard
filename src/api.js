// адреса API розбита на 3 частини:
// 1. хост        https://lldev.thespacedevs.com
// 2. endpoint    /2.2.0/launch/previous/ (список) або /2.2.0/launch/{id}/ (деталі)
// 3. параметри   ?search=...&limit=... (їх збирає HomePage з форми)

export const API_HOST = "https://lldev.thespacedevs.com";

const API_VERSION = "2.2.0";

// endpoint списку запусків
export const LAUNCHES_ENDPOINT = `/${API_VERSION}/launch/previous/`;

// endpoint одного запуску, id беремо з адреси сторінки
export function launchEndpoint(id) {
  return `/${API_VERSION}/launch/${encodeURIComponent(id)}/`;
}

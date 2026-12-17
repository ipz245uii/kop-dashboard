// адреса API розбита на 3 частини:
// 1. хост        https://lldev.thespacedevs.com
// 2. endpoint    /2.2.0/launch/previous/
// 3. параметри   ?search=...&limit=... (їх збирає App з форми)

export const API_HOST = "https://lldev.thespacedevs.com";

const API_VERSION = "2.2.0";
export const LAUNCHES_ENDPOINT = `/${API_VERSION}/launch/previous/`;

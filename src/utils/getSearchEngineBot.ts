const SEARCH_ENGINE_BOTS = [
  ['Googlebot', /googlebot|google-inspectiontool/i],
  ['Bingbot', /bingbot|bingpreview/i],
  ['DuckDuckBot', /duckduckbot/i],
  ['YandexBot', /yandexbot/i],
  ['Baiduspider', /baiduspider/i],
  ['Applebot', /applebot/i],
] as const;

export const getSearchEngineBot = (
  userAgent: string | null,
): (typeof SEARCH_ENGINE_BOTS)[number][0] | undefined =>
  SEARCH_ENGINE_BOTS.find(([, pattern]) => pattern.test(userAgent ?? ''))?.[0];

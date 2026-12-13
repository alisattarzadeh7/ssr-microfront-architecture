import { getDemoSession } from './getDemoSession';

const getTypedCookiesHeader = (cookieHeader: string | null | undefined) => ({
  demoSessionActive: getDemoSession(cookieHeader ?? null),
  language: cookieHeader?.match(/(?:^|;)\s*language=([^;]+)/)?.[1],
});

export default getTypedCookiesHeader;

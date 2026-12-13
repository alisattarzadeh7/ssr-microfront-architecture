export function getDemoSession(cookieHeader: string | null): boolean {
  return cookieHeader?.split(';').some((part) => part.trim() === 'demo_session=active') ?? false;
}

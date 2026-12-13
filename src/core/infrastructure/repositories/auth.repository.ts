import { getDemoSession } from '@/utils/getDemoSession';

// Illustrative browser session only. A real application must use a server-managed session.
class AuthRepository {
  hasDemoSession() {
    return typeof document !== 'undefined' && getDemoSession(document.cookie);
  }

  startDemoSession() {
    if (typeof document !== 'undefined') document.cookie = 'demo_session=active; Path=/; SameSite=Lax';
  }

  endDemoSession() {
    if (typeof document !== 'undefined') document.cookie = 'demo_session=; Path=/; Max-Age=0; SameSite=Lax';
  }
}

export default AuthRepository;

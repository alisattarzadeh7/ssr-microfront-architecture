import RouteRegistry from '@/constants/RouteRegistry';
import { Navigate } from '@hydra-micro-front/utils';

const navigateSoftOrHard = async (appName: 'sampleOne' | 'sampleTwo') => {
  const path = RouteRegistry[appName].root;
  if (typeof window !== 'undefined' && window.location.pathname !== path) {
    await Navigate.prefetchAndPush(path);
  }
};

export default navigateSoftOrHard;

import type { ObserverType, SwEvent } from '../../../types/sw.type.ts';
import { onUnmounted } from 'vue';

const useSwObserver = () => {
  const observers: Array<ObserverType> = [];

  const handleMessage = (e: MessageEvent<any>) => {
    observers
      .filter((obs) => obs.evt === e.data.evt)
      .forEach((observer) => {
        observer.callbackFn(e?.data?.payload);
      });
  };

  const dispatch = async (message: { evt: SwEvent; payload?: any }) => {
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        if (registrations.length) {
          const serviceWorkerRegistration = await navigator.serviceWorker.ready;
          await serviceWorkerRegistration.pushManager.getSubscription();
          if (navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller?.postMessage({
              type: message.evt,
              payload: message.payload,
            });
          }
        }
      }
    } catch (e) {}
  };

  const listen = (observer: ObserverType) => {
    if (typeof window !== 'undefined') {
      observers.push(observer);
      navigator.serviceWorker.addEventListener('message', handleMessage);
    }
  };

  onUnmounted(() => {
    if (typeof window !== 'undefined') {
      navigator.serviceWorker.removeEventListener('message', handleMessage);
    }
  });

  return {
    dispatch,
    listen,
  };
};

export default useSwObserver;

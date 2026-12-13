import type { swMessageType } from '@/service-worker/types.ts';

declare let self: ServiceWorkerGlobalScope;

const broadcastMessage = async ({ evt, payload }: swMessageType) => {
  const clients = await self.clients.matchAll({
    type: 'window',
    includeUncontrolled: true,
  });

  clients.forEach((client) => {
    client?.postMessage({ evt, payload, focused: client.focused });
  });
};

export default broadcastMessage;

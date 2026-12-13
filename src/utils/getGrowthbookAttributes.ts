import { randomUUID } from 'node:crypto';

export type GrowthBookAttributes = {
  id: string;
  host: string;
  signedIn: boolean;
};

const getGrowthbookAttributes = (request: Request): GrowthBookAttributes => ({
  id: request.headers.get('x-request-id') ?? randomUUID(),
  host: new URL(request.url).hostname,
  signedIn: request.headers.get('cookie')?.includes('demo_session=active') ?? false,
});

export default getGrowthbookAttributes;

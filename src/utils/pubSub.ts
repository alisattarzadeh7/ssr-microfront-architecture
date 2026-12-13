import routes from '@/config/routes.config.ts';
import { PubSub } from '@hydra-micro-front/utils';

const pubSub = new PubSub<'shell' | keyof typeof routes>('shell');
export default pubSub;

import crypto from 'node:crypto';
import packageJson from '../../package.json';
import type { MicroAppInfo } from '@/types';

const getContentHash = (keys: { body: string; appInfo: MicroAppInfo }, signedIn: boolean) =>
  crypto.createHash('sha256')
    .update(`${keys.body}${JSON.stringify(keys.appInfo)}${signedIn}${packageJson.version}`)
    .digest('hex');

export default getContentHash;

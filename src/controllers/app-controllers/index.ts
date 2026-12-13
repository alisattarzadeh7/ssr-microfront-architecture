import MainController from '@/controllers/app-controllers/MainController.ts';
import MicroAppGateway from '@/utils/MicroAppsGateway.ts';

export const microAppGateway = new MicroAppGateway([new MainController()]);

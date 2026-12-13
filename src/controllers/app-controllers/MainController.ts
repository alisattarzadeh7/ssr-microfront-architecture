import { Route } from '@/utils/decorators/Route.decorator';
import microAppRegistry from '@/utils/MicroAppsRegistry';

class MainController {
  @Route('/sample-one')
  getSampleOneHtml(url: URL, req: Request) {
    const upstreamUrl = new URL(url);
    upstreamUrl.pathname = url.pathname.replace(/^\/sample-one/, '') || '/';
    return microAppRegistry.apps.sampleOne.getContent(upstreamUrl, req);
  }

  @Route('/sample-two')
  getSampleTwoHtml(url: URL, req: Request) {
    const upstreamUrl = new URL(url);
    upstreamUrl.pathname = url.pathname.replace(/^\/sample-two/, '') || '/';
    return microAppRegistry.apps.sampleTwo.getContent(upstreamUrl, req);
  }
}

export default MainController;

import React, {
  Activity,
  Fragment,
  PropsWithChildren,
  type ReactNode,
  useEffect,
  useState,
} from 'react';
import LayoutController from '@/controllers/layout-controller';
import pubSub from '@/utils/pubSub.ts';
import { Success } from '@/utils/result.ts';
import { LayoutParts } from '@/controllers/layout-controller/layout.config.ts';

interface LayoutComponentControllerProps {
  url: URL;
  partName: LayoutParts;
  controlBehaviour?: 'display' | 'render';
}

const LayoutComponentController: React.FC<PropsWithChildren<LayoutComponentControllerProps>> = ({
  url,
  children,
  partName,
  controlBehaviour,
}) => {
  const [has, setHas] = useState(() => new LayoutController(url).has(partName));

  useEffect(() => {
    void pubSub.subscribe('app:route-changed', async (data: any) => {
      const nextUrl = new URL(data.payload.to.path, window.location.origin);
      const controller = new LayoutController(nextUrl);
      setHas(controller.has(partName));
      return new Success(true);
    });
  }, []);

  if (controlBehaviour === 'display') {
    return (
      <Activity mode={has ? 'visible' : 'hidden'}>
        <Fragment>{children}</Fragment>
      </Activity>
    );
  }

  if (!has) {
    return null;
  }

  return <>{children}</>;
};

export default LayoutComponentController;

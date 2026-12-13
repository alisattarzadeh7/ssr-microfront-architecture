import UserDeviceIdentifier from '@/utils/UserDeviceIdentifier.ts';

const addDevicePathname = (url: URL, userAgent: string | null) => {
  const newUrl = new URL(url);
  if (UserDeviceIdentifier.isDesktop(userAgent)) newUrl.pathname = `desktop${url.pathname}`;
  else if (UserDeviceIdentifier.isMobile(userAgent)) newUrl.pathname = `mobile${url.pathname}`;
  return newUrl;
};

export default addDevicePathname;

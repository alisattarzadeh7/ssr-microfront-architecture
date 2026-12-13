export const MOBILE_REGEX = /Mobile|iP(hone|od|ad)|Android|BlackBerry|IEMobile|Opera M(obi|ini)/;

class UserDeviceIdentifier {
  static isMobile(userAgent?: string | null) {
    return MOBILE_REGEX.test(userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : ''));
  }

  static isDesktop(userAgent?: string | null) {
    return !this.isMobile(userAgent);
  }
}

export default UserDeviceIdentifier;

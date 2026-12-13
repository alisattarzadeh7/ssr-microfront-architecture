import { ValueObject } from '../primitives/ValueObject.ts';

export interface IAuthTokenValue {
  readonly access_token: string;
  readonly expires_in: number;
  readonly refresh_token: string;
  readonly refresh_token_expires_in: number;
  readonly token_type: string;
}

class AuthToken extends ValueObject<IAuthTokenValue> {
  constructor(value: IAuthTokenValue) {
    super(value);
  }

  static create(params: IAuthTokenValue) {
    const authToken = new AuthToken(params);
    Object.assign(authToken, params);
    return authToken;
  }
}

export default AuthToken;

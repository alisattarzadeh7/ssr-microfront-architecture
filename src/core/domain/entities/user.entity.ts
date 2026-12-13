import { Entity } from '../primitives/Entity';

export interface UserType {
  id: string;
  displayName: string;
}

class User extends Entity<string> implements UserType {
  readonly displayName!: string;

  static create(value: UserType): User {
    const user = new User(value.id);
    Object.assign(user, value);
    return user;
  }
}

export default User;

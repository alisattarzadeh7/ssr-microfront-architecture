import AuthRepository from '@/core/infrastructure/repositories/auth.repository';

export default class EndDemoSessionCommand {
  constructor(private readonly repository = new AuthRepository()) {}

  execute() {
    this.repository.endDemoSession();
  }
}

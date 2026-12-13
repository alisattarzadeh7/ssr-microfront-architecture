import AuthRepository from '@/core/infrastructure/repositories/auth.repository';

export default class StartDemoSessionCommand {
  constructor(private readonly repository = new AuthRepository()) {}

  execute() {
    this.repository.startDemoSession();
  }
}

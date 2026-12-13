import { create } from 'zustand';
import AuthRepository from '@/core/infrastructure/repositories/auth.repository';
import StartDemoSessionCommand from '@/core/application/commands/authentication/startDemoSession.command';
import EndDemoSessionCommand from '@/core/application/commands/authentication/endDemoSession.command';

const repository = new AuthRepository();

type AuthState = {
  isLoggedIn: boolean;
  startDemoSession: () => void;
  endDemoSession: () => void;
};

export const useAuthentication = create<AuthState>((set) => ({
  isLoggedIn: repository.hasDemoSession(),
  startDemoSession: () => {
    new StartDemoSessionCommand(repository).execute();
    set({ isLoggedIn: true });
  },
  endDemoSession: () => {
    new EndDemoSessionCommand(repository).execute();
    set({ isLoggedIn: false });
  },
}));

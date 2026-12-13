import { defineStore } from 'pinia';
import { ref } from 'vue';
import AuthRepository from '@/core/infrastructure/repositories/auth.repository';
import StartDemoSessionCommand from '@/core/application/commands/authentication/startDemoSession.command';
import EndDemoSessionCommand from '@/core/application/commands/authentication/endDemoSession.command';

export const useAuthentication = defineStore('authentication', () => {
  const repository = new AuthRepository();
  const isLoggedIn = ref(repository.hasDemoSession());

  const startDemoSession = () => {
    new StartDemoSessionCommand(repository).execute();
    isLoggedIn.value = true;
  };
  const endDemoSession = () => {
    new EndDemoSessionCommand(repository).execute();
    isLoggedIn.value = false;
  };

  return { isLoggedIn, startDemoSession, endDemoSession };
});

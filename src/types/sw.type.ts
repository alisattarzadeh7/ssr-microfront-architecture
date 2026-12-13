export type SwEvent = 'SHELL_UPDATED';
export type ObserverType = { evt: SwEvent; callbackFn: (payload: unknown) => void };
export type swMessageType<T = unknown> = { evt: SwEvent; payload?: T };

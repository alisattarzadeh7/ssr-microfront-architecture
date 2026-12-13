import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'dev.example.microfrontshell',
  appName: 'SSR Microfrontend Architecture',
  server: { url: 'http://10.0.2.2:3333', cleartext: true },
  plugins: {
    SplashScreen: { launchShowDuration: 0, launchAutoHide: true },
    StatusBar: { overlaysWebView: false, style: 'Light', backgroundColor: '#214f91' },
  },
};

export default config;

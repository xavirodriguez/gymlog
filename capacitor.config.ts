import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gymlog.exercisesoffline',
  appName: 'Exercises Offline',
  webDir: 'dist',
  android: {
    allowMixedContent: false
  }
};

export default config;

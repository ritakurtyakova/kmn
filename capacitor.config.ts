import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.kmn',
  appName: 'Камень Ножницы Бумага',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;

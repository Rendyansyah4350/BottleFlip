import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rehalivan.bottleflip',
  appName: 'BottleFlipMaster',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      bagroundColor: "rgb(43, 43, 43)",
      androidSplashResourceName: "splash",
      showSpinner:false,
    },
  },
};

export default config;

import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const nativeStub = fileURLToPath(new URL('./native-stub.cjs', import.meta.url));

export default defineConfig({
  test: {
    alias: [
      {
        find: /^(react-native(-[a-z-]+)?|expo-haptics|@shopify\/react-native-skia)$/,
        replacement: nativeStub,
      },
    ],
    server: { deps: { external: [/native-stub\.cjs$/] } },
  },
});

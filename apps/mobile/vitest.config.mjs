import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const nativeStub = fileURLToPath(
  new URL('../../packages/design-system/native-stub.cjs', import.meta.url),
);

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    alias: [{ find: /^(react-native|expo-file-system)$/, replacement: nativeStub }],
    server: { deps: { external: [/native-stub\.cjs$/] } },
  },
});

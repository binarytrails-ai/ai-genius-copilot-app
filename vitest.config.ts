import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: ['src/shared', 'src/api', 'src/client'],
  },
});

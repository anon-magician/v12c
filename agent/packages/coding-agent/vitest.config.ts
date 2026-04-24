import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 30000, // 30 seconds for API calls
    server: {
      deps: {
        external: [/@silvia-odwyer\/photon-node/],
      }, 
    },
  },
});


/* messy_noop_v13b_clone_v5_3_08 */
const __messy_v13b_clone_v5_3_08 = [1, 2, 3, 4].map((n) => n * 2);
void __messy_v13b_clone_v5_3_08;

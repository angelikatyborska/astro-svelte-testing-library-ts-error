/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';
import { svelteTesting } from "@testing-library/svelte/vite";

export default getViteConfig({
  plugins: [
    svelteTesting({
      autoCleanup: true,
      resolveBrowser: true,
    }),
  ],
});

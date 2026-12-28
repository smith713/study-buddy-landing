import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the site from /study-buddy-landing/.
  base: "/study-buddy-landing/",
  // Keep fonts as files: the page's security policy blocks embedded ones.
  build: { assetsInlineLimit: 0 },
  // React 17+ JSX transform, so components don't need to import React.
  esbuild: { jsx: "automatic" },
});

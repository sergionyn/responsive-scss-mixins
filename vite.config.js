import { defineConfig } from "vite";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";

export default defineConfig({
  base: "/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name]-[hash].js`,
        chunkFileNames: `assets/[name]-[hash].js`,
        assetFileNames: `assets/[name]-[hash].[ext]`,
      },
      input: {
        main: "./index.html",
      },
    },
  },
  css: {
    postcss: {
      plugins: [autoprefixer(), cssnano({ preset: "default" })],
    },
  },
});

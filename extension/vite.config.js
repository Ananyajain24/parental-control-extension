import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        background: "src/background.js",
        content: "src/content.js"
      },
      output: {
        entryFileNames: "[name].js"
      }
    }
  },
  plugins: [
    viteStaticCopy({
      targets: [
        { src: "public/*", dest: "." }
      ]
    })
  ]
});

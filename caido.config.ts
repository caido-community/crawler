import { defineConfig } from '@caido-community/dev';
import tailwindcss from "@tailwindcss/vite";
import vue from '@vitejs/plugin-vue';
import path from "path";

const id = "crawler";
export default defineConfig({
  id,
  name: "Crawler",
  description: "Automatic website crawler for sitemap discovery",
  version: "1.1.0",
  author: {
    name: "Caido Labs Inc.",
    email: "dev@caido.io",
    url: "https://caido.io",
  },
  plugins: [
    {
      kind: "backend",
      id: "crawler-backend",
      root: "packages/backend",
    },
    {
      kind: 'frontend',
      id: "crawler-frontend",
      root: 'packages/frontend',
      backend: {
        id: "crawler-backend",
      },
      vite: {
        plugins: [vue(), tailwindcss()],
        build: {
          rollupOptions: {
            external: [
              '@caido/frontend-sdk', 
              "@codemirror/autocomplete", 
              "@codemirror/commands", 
              "@codemirror/language", 
              "@codemirror/lint", 
              "@codemirror/search", 
              "@codemirror/state", 
              "@codemirror/view", 
              "@lezer/common", 
              "@lezer/highlight", 
              "@lezer/lr",
              "vue",

            ]
          }
        },
        resolve: {
          alias: [
            {
              find: "@",
              replacement: path.resolve(__dirname, "packages/frontend/src"),
            },
          ],
        },
      }
    }
  ]
});
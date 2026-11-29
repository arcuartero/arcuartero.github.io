import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    // Lovable's editor script is only needed in the Lovable dev preview, not on the live site.
    {
      name: "lovable-editor-script",
      apply: "serve",
      transformIndexHtml: () => [
        { tag: "script", attrs: { src: "https://cdn.gpteng.co/gptengineer.js", type: "module" }, injectTo: "body-prepend" },
      ],
    },
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

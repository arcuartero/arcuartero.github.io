import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
// The production client bundle uses Preact (React-compatible, ~35 KB lighter once compressed).
// Prerendering (SSR build) and the dev server keep using React.
const preactAliases = [
  { find: /^react-dom\/client$/, replacement: "preact/compat/client" },
  { find: /^react-dom$/, replacement: "preact/compat" },
  { find: /^react\/jsx-runtime$/, replacement: "preact/jsx-runtime" },
  { find: /^react\/jsx-dev-runtime$/, replacement: "preact/jsx-dev-runtime" },
  { find: /^react$/, replacement: "preact/compat" },
];

export default defineConfig(({ command, mode, isSsrBuild }) => ({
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
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "./src") },
      ...(command === "build" && !isSsrBuild ? preactAliases : []),
    ],
  },
}));

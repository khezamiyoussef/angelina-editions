// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GITHUB_PAGES=1 builds a fully static, prerendered site served from
// https://khezamiyoussef.github.io/angelina-editions/ (see .github/workflows/pages.yml).
// Without it, dev and Lovable builds behave exactly as before.
const pages = process.env["GITHUB_PAGES"] === "1";
const base = "/angelina-editions/";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(pages && {
      prerender: { enabled: true, crawlLinks: false },
      pages: [{ path: "/" }],
    }),
  },
  ...(pages && {
    vite: { base },
    nitro: false,
  }),
});

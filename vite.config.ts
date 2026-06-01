// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// When deploying on Vercel (VERCEL=1 is set automatically), switch the nitro
// preset to "vercel" so the build emits a `.vercel/output` directory that
// Vercel's Build Output API picks up. In every other environment we keep the
// default behaviour (Lovable sandbox -> cloudflare, local -> vite only).
const isVercel = !!process.env.VERCEL;

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  ...(isVercel
    ? {
        nitro: {
          preset: "vercel",
          output: {
            dir: ".vercel/output",
            publicDir: "static",
            serverDir: "functions/__server.func",
          },
        },
      }
    : {}),
});

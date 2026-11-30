// OpenNext adapter config for deploying this Next.js app to Cloudflare Workers.
// https://opennext.js.org/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default {
  ...defineCloudflareConfig({
    // Prerendered pages are served from Workers static assets. No R2/KV
    // bucket is needed. Trade-off: ISR revalidation does not persist between
    // deploys; pages refresh on every deploy, which suits this mostly-static site.
    incrementalCache: staticAssetsIncrementalCache,
  }),
  // `npm run build` runs the adapter (see package.json), so the adapter must
  // call the plain Next.js build directly to avoid recursion.
  buildCommand: "npm run build:next",
};

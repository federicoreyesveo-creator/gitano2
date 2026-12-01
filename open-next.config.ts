import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Las páginas que Next ya dejó armadas en el build (la home) se sirven tal cual desde los archivos estáticos,
// sin volver a generarlas en cada visita: la respuesta baja de ~0.7 s a casi nada.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

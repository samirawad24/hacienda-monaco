// GitHub Pages serves this project under /hacienda-monaco/. Plain <img> and
// TextureLoader paths don't get Next's basePath applied automatically, so we
// prefix them explicitly. Must match basePath in next.config.ts.
export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/hacienda-monaco" : "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

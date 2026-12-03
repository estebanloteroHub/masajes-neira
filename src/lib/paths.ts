/** Prefijo de despliegue (vacío en local, `/masajes-neira` en GitHub Pages). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Ruta absoluta a un fichero de `public/` respetando el basePath. Úsala en <video>, CSS inline, etc. */
export function asset(path: string) {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Loader de next/image compatible con export estático.
 * - Unsplash: su CDN redimensiona (w, q, auto=format) → srcset real sin servidor.
 * - Locales (`/…`): se sirven tal cual desde public/, con el basePath delante.
 */
type LoaderArgs = { src: string; width: number; quality?: number };

const UNSPLASH = "https://images.unsplash.com/";

export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith(UNSPLASH)) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    if (!url.searchParams.has("auto")) url.searchParams.set("auto", "format");
    if (!url.searchParams.has("fit")) url.searchParams.set("fit", "max");
    return url.toString();
  }

  if (src.startsWith("/")) {
    return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
  }

  return src;
}

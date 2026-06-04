// Custom-Loader für next/image im statischen Export.
// Stellt den GitHub-Pages-basePath voran (lokal leer), damit Bild-URLs
// auch unter /mwn-niefern/ korrekt aufgelöst werden.
type LoaderParams = { src: string; width: number; quality?: number };

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function mwnImageLoader({ src }: LoaderParams): string {
  if (/^https?:\/\//.test(src)) return src; // externe URLs unverändert
  return `${BASE}${src}`;
}

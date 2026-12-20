// Префикс статики для GitHub Pages project site (/<repo>).
// Next сам префиксит _next/, шрифты, icon.svg и router.push; этот helper
// нужен только для «сырых» URL в JSX: iframe, <img>, public-файлы.

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const BASE_PATH = rawBasePath.replace(/\/+$/, "");

/**
 * Добавляет basePath к корневому пути. Внешние URL, data: и якоря
 * возвращаются без изменений, поэтому helper безопасно применять
 * к произвольным src.
 */
export function assetPath(path: string): string {
  if (!path) return path;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path)) return path;

  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

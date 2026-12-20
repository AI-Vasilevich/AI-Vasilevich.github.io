import type { NextConfig } from "next";

// GitHub Pages project site живёт под /<repo>/, user site или свой домен —
// в корне. Значение приходит из workflow (actions/configure-pages) через
// NEXT_PUBLIC_BASE_PATH; пустая строка означает корень.
const normalizeBasePath = (value: string | undefined) => {
  const trimmed = (value ?? "").trim().replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "";
};

const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // GitHub Pages — только статика: next build пишет готовый сайт в out/.
  output: "export",
  // Каждый маршрут — каталог с index.html; так Pages отдаёт его без магии.
  trailingSlash: true,
  basePath,
  images: {
    // Оптимизатор next/image требует сервер и на статике недоступен.
    unoptimized: true,
  },
  env: {
    // Нормализованное значение для клиентского assetPath().
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;

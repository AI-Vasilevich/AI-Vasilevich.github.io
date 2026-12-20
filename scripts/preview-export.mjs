// Локальный предпросмотр статического экспорта out/ с эмуляцией GitHub
// Pages: user site в корне /, project site под /<repo>/, редирект на слэш
// и 404.html. Запуск: npm run preview  (по умолчанию http://localhost:4173/)
// Project site: PREVIEW_BASE_PATH=/PortFolio npm run preview

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const rawBase = process.env.PREVIEW_BASE_PATH ?? "/";
const base = rawBase.replace(/^\/+|\/+$/g, "");
const prefix = base ? `/${base}` : "";
const port = Number(process.env.PORT ?? 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

async function sendFile(res, filePath, status = 200) {
  const body = await readFile(filePath);
  res.writeHead(status, {
    "content-type": MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  res.end(body);
}

async function send404(res) {
  await sendFile(res, join(root, "404.html"), 404);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    const originalPath = decodeURIComponent(url.pathname);
    let pathname = originalPath;

    if (prefix) {
      if (pathname === prefix) {
        res.writeHead(308, { location: `${prefix}/${url.search}` });
        res.end();
        return;
      }
      if (!pathname.startsWith(`${prefix}/`)) {
        await send404(res);
        return;
      }
      pathname = pathname.slice(prefix.length);
    }

    const relative = normalize(pathname).replace(/^[/\\]+/, "");
    let target = join(root, relative || "index.html");

    if (!target.startsWith(root.endsWith(sep) ? root : `${root}${sep}`)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    let info = await stat(target).catch(() => null);

    if (info?.isDirectory()) {
      if (!originalPath.endsWith("/")) {
        res.writeHead(308, { location: `${originalPath}/${url.search}` });
        res.end();
        return;
      }
      target = join(target, "index.html");
      info = await stat(target).catch(() => null);
    }

    if (!info?.isFile()) {
      await send404(res);
      return;
    }

    await sendFile(res, target);
  } catch {
    res.writeHead(500);
    res.end("Preview server error");
  }
});

server.listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}${prefix}/`);
});

import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import { TOPICS } from "./src/lib/content/topics.mjs";

/**
 * Finish PGLite bootstrap during dev-server setup (before traffic). Vite awaits
 * async `configureServer` hooks. Production: `src/lib/db` kicks `ensureDbReady`
 * on import.
 */
function pgliteBootstrapPlugin(): Plugin {
  return {
    name: "app-builder:pglite-bootstrap",
    apply: "serve",
    async configureServer(server) {
      try {
        const mod = (await server.ssrLoadModule("/src/lib/db.ts")) as {
          ensureDbReady?: () => Promise<void>;
        };
        if (typeof mod.ensureDbReady === "function") {
          await mod.ensureDbReady();
        }
      } catch (err) {
        console.error("[app-builder] DB bootstrap failed:", err);
        throw err;
      }
    },
  };
}

/**
 * Live-preview OAuth popup — handled HERE so the agent never has to create a
 * `/auth/popup` route (and cannot break it by scaffolding a React page that
 * paints the full app shell in the popup).
 *
 * `signIn` (client.ts) opens `/auth/popup?providerId=…` in a top-level window.
 * This middleware runs before TanStack Start, calls `handleAuthPopupRequest`,
 * and returns the 302 / completion HTML. Deployed apps do not use the popup
 * (full-page OAuth redirect), so `apply: "serve"` is enough.
 */
function authPopupPlugin(): Plugin {
  return {
    name: "app-builder:auth-popup",
    apply: "serve",
    configureServer(server) {
      // Register immediately (not in a returned post-hook) so we run BEFORE
      // TanStack Start / the SPA HTML fallback. A model-authored
      // `src/routes/auth/popup.tsx` React page must never win this path.
      server.middlewares.use(async (req, res, next) => {
        try {
          const rawUrl = req.url ?? "";
          const pathOnly = rawUrl.split("?", 1)[0] ?? "";
          if (pathOnly !== "/auth/popup") {
            next();
            return;
          }
          if ((req.method ?? "GET").toUpperCase() !== "GET") {
            res.statusCode = 405;
            res.setHeader("content-type", "text/plain; charset=utf-8");
            res.end("Method Not Allowed");
            return;
          }

          const host = String(req.headers["x-forwarded-host"] ?? req.headers.host ?? "localhost:8080");
          const proto = String(
            req.headers["x-forwarded-proto"] ??
              ((req.socket as { encrypted?: boolean } | undefined)?.encrypted ? "https" : "http"),
          );
          const requestHeaders = new Headers();
          for (const [key, value] of Object.entries(req.headers)) {
            if (value === undefined) continue;
            if (Array.isArray(value)) {
              for (const v of value) requestHeaders.append(key, v);
            } else {
              requestHeaders.set(key, value);
            }
          }
          // Ensure Host is the public preview host so Better Auth's dynamic
          // baseURL / redirect_uri match the popup origin.
          if (!requestHeaders.has("host")) requestHeaders.set("host", host);

          const request = new Request(`${proto}://${host}${rawUrl}`, {
            method: "GET",
            headers: requestHeaders,
          });

          const mod = (await server.ssrLoadModule("/src/lib/auth/popup.server.ts")) as {
            handleAuthPopupRequest: (req: Request) => Promise<Response>;
          };
          const response = await mod.handleAuthPopupRequest(request);

          res.statusCode = response.status;
          // Preserve multiple Set-Cookie headers (OAuth state + session).
          const setCookies =
            typeof response.headers.getSetCookie === "function"
              ? response.headers.getSetCookie()
              : [];
          response.headers.forEach((value, key) => {
            if (key.toLowerCase() === "set-cookie") return;
            res.setHeader(key, value);
          });
          for (const cookie of setCookies) {
            res.appendHeader("set-cookie", cookie);
          }
          const body = Buffer.from(await response.arrayBuffer());
          res.end(body);
        } catch (err) {
          console.error("[app-builder] /auth/popup handler failed:", err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("content-type", "text/plain; charset=utf-8");
            res.end("auth popup failed");
          }
        }
      });
    },
  };
}

/**
 * Nitro's Vercel preset writes the SSR bundle to
 * `node_modules/.nitro/vite/services/ssr/index.js` and does not emit
 * `dist/server/server.js`. TanStack Start's prerender preview imports that
 * path. Copy the bundle into place after the SSR environment build and before
 * the prerender preview starts.
 */
function prerenderServerEntryPlugin(): Plugin {
  return {
    name: "app-builder:prerender-server-entry",
    apply: "build",
    buildApp: {
      order: "post",
      async handler() {
        const srcDir = path.resolve("node_modules/.nitro/vite/services/ssr");
        const srcFile = path.join(srcDir, "index.js");
        if (!fs.existsSync(srcFile)) return;
        const destDir = path.resolve("dist/server");
        fs.mkdirSync(destDir, { recursive: true });
        // Chunks import "../index.js". The prerender preview imports "server.js"
        // (basename of the TanStack server entry). One module instance serves both.
        fs.copyFileSync(srcFile, path.join(destDir, "index.js"));
        fs.writeFileSync(
          path.join(destDir, "server.js"),
          'export { default } from "./index.js";\n',
        );
        const assets = path.join(srcDir, "assets");
        if (fs.existsSync(assets)) {
          fs.cpSync(assets, path.join(destDir, "assets"), { recursive: true });
        }
      },
    },
  };
}

// `0.0.0.0:8080` is the live-preview contract — don't change host/port.
// Keep `nitro` gated to `build` (the Vercel deploy target): enabled in dev it
// opens a second dev-server port, which breaks the single-port preview.
// The dev server starts once `src/router.tsx` and `src/routes/` exist — see
// AGENTS.md § "First scaffold".
export default defineConfig(({ command }) => ({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    pgliteBootstrapPlugin(),
    // Before tanstackStart so /auth/popup never falls through to the SPA.
    authPopupPlugin(),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        filter: ({ path }) => {
          if (path.includes("#")) return false;
          const pathname = (path.split(/[?#]/)[0] ?? path).replace(/\/+$/, "") || "/";
          if (pathname === "/news" || pathname.startsWith("/bertanya")) return false;
          if (pathname === "/dashboard" || pathname === "/api" || pathname.startsWith("/api/")) {
            return false;
          }
          if (pathname === "/rss.xml") return true;
          if (/\.[a-z0-9]+$/i.test(pathname)) return false;
          return true;
        },
      },
      pages: [
        { path: "/" },
        { path: "/blog" },
        { path: "/blog/aplikasi-ai-mutu" },
        { path: "/blog/institusi-konstruksi-ramping" },
        { path: "/blog/belajar-dan-asesmen-zaman-ai" },
        { path: "/blog/komputasi-konstruksi-bersama-ai" },
        { path: "/blog/refleksi-seri-simulasi-ice-2026" },
        { path: "/publikasi" },
        { path: "/riset" },
        { path: "/riset-2027-2029" },
        { path: "/rss.xml" },
        ...TOPICS.map((topic) => ({ path: `/topik/${topic.slug}` })),
      ],
    }),
    ...(command === "build"
      ? [prerenderServerEntryPlugin(), nitro({ preset: "vercel" })]
      : []),
    viteReact(),
  ],
}));

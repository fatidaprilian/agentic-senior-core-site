import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const ROOT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const DIST_HTML_PATH = path.join(ROOT_DIR, "dist", "index.html");
const SSR_OUT_DIR = path.join(ROOT_DIR, "node_modules", ".tmp", "ssr");
const ROOT_MARKER = '<div id="root"></div>';

async function prerender() {
  try {
    await build({
      root: ROOT_DIR,
      logLevel: "silent",
      build: {
        ssr: "src/entry-server.tsx",
        outDir: SSR_OUT_DIR,
        emptyOutDir: true,
      },
    });

    const entryPath = path.join(SSR_OUT_DIR, "entry-server.js");
    const entryModule = await import(pathToFileURL(entryPath).href);
    if (typeof entryModule.render !== "function") {
      throw new Error("SSR entry did not export a render() function.");
    }

    const appHtml = entryModule.render();
    if (typeof appHtml !== "string" || appHtml.trim().length === 0) {
      throw new Error("SSR render() returned empty HTML.");
    }

    const template = await readFile(DIST_HTML_PATH, "utf8");
    if (!template.includes(ROOT_MARKER)) {
      throw new Error(`Missing ${ROOT_MARKER} marker in dist/index.html.`);
    }

    const rendered = template.replace(
      ROOT_MARKER,
      `<div id="root">${appHtml}</div>`,
    );
    await writeFile(DIST_HTML_PATH, rendered, "utf8");
    console.log(
      `[prerender] Injected ${appHtml.length} bytes into dist/index.html`,
    );
  } finally {
    await rm(SSR_OUT_DIR, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exitCode = 1;
});

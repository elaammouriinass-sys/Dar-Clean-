import { cp, mkdir, rm } from "node:fs/promises";
import { build } from "esbuild";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const path of ["index.html", "ar.html", "admin", "css", "data", "images", "js"]) {
  await cp(path, `dist/${path}`, { recursive: true });
}
await build({
  entryPoints: ["src/hero-motion.js"],
  outfile: "dist/js/hero-motion.js",
  bundle: true,
  minify: true,
  format: "iife",
  define: { "process.env.NODE_ENV": '"production"' }
});

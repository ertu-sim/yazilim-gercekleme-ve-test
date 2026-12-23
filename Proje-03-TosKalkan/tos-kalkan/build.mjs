import { build } from "esbuild";
import { cpSync } from "node:fs";
await build({ entryPoints: ["src/background.ts", "src/content.ts", "src/panel.ts", "src/options.ts", "src/demo.ts"], bundle: true, outdir: "dist", format: "iife", target: "chrome116" });
cpSync("public", "dist", { recursive: true });

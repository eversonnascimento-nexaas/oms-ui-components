import { defineConfig } from "tsup";

export default defineConfig((options) => ({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  // Só limpa em build de produção, não em watch mode
  clean: !options.watch,
  minify: true,
  external: ["react", "react-dom", "react-hook-form"],
  // Permite importar imagens como módulos
  loader: {
    ".png": "dataurl",
    ".jpg": "dataurl",
    ".jpeg": "dataurl",
    ".svg": "dataurl",
    ".gif": "dataurl",
    ".webp": "dataurl",
  },
}));

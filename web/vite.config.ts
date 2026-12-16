import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

/*
 * Four builds from one source:
 *   `npm run build`                 the shop at index.html and the admin panel (CMS) at
 *                                   admin.html, which postbuild moves to cms/index.html
 *   `npm run build:artifact`        the shop as one page for the claude.ai preview
 *   `npm run build:admin-demo`      the CMS as one page answering from src/admin/demo.js,
 *                                   so its screens can be looked at without a server
 *
 * The CMS is a separate entry rather than a route inside the shop, so none of it
 * (screens, endpoint names, the audit trail's shape) ships to a customer.
 */
const page = (name: string) => fileURLToPath(new URL(`./${name}`, import.meta.url));

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), "VITE_"), ...process.env };
  const adminDemo = mode === "admin-demo";
  // Demo mode answers from invented data and accepts any sign-in: never let a stray
  // variable bake it into the real panel.
  if (!adminDemo && env.VITE_ADMIN_DEMO) {
    throw new Error("VITE_ADMIN_DEMO is set for a build that is not the demo build. Unset it.");
  }
  const onePage = mode === "artifact" || adminDemo;

  return {
    base: onePage ? "./" : "/",
    plugins: [vue(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    build: onePage
      ? {
          outDir: adminDemo ? "dist-admin-demo" : "dist-artifact",
          copyPublicDir: false,
          cssCodeSplit: false,
          rollupOptions: {
            input: page(adminDemo ? "admin.html" : "index.html"),
            output: { inlineDynamicImports: true },
          },
        }
      : {
          rollupOptions: { input: { index: page("index.html"), admin: page("admin.html") } },
        },
  };
});
